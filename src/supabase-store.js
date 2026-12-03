// Tầng lưu trữ Đám mây Supabase (PostgreSQL + Storage Media) dành cho môi trường Production trên Vercel
const crypto = require('node:crypto');
const { createClient } = require('@supabase/supabase-js');
const { MBTI_QUESTIONS } = require('./data/questions');

let supabaseClient = null;

function isSupabaseConfigured() {
  const url = process.env.SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
  return Boolean(url && key && !url.includes('your-project-id'));
}

function getSupabase() {
  if (supabaseClient) return supabaseClient;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  supabaseClient = createClient(url, key, {
    auth: { persistSession: false }
  });
  return supabaseClient;
}

function getMediaBaseUrl() {
  const url = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'nttu-media';
  if (!url || url.includes('your-project-id')) return null;
  return `${url}/storage/v1/object/public/${bucket}`;
}

function generateSessionCode() {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `NTTU-${datePart}-${randPart}`;
}

let seededOnce = false;

async function ensureQuestionsSeeded(sb) {
  if (seededOnce) return;
  const { count, error } = await sb
    .from('questions')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true);

  if (error) {
    throw new Error(
      `Chưa khởi tạo bảng trên Supabase (${error.message}). Hãy chạy file database/supabase_schema.sql trong Supabase SQL Editor.`
    );
  }

  if ((count || 0) < MBTI_QUESTIONS.length) {
    const payload = MBTI_QUESTIONS.map((q) => ({
      order_index: q.order_index,
      question_group: q.question_group || 'Bảng A',
      content: q.content,
      dimension: q.dimension,
      target_pole: q.target_pole,
      is_active: true
    }));
    const { error: upsertErr } = await sb
      .from('questions')
      .upsert(payload, { onConflict: 'order_index' });
    if (upsertErr) throw new Error(`Lỗi nạp câu hỏi lên Supabase: ${upsertErr.message}`);
  }

  seededOnce = true;
}

async function getAllActiveQuestions() {
  const sb = getSupabase();
  await ensureQuestionsSeeded(sb);

  const { data, error } = await sb
    .from('questions')
    .select('id, order_index, question_group, content, dimension, target_pole')
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  if (error) throw new Error(`Lỗi đọc câu hỏi Supabase: ${error.message}`);
  return data || [];
}

async function createTestSession(userAgent = null) {
  const sb = getSupabase();
  const questions = await getAllActiveQuestions();
  const sessionCode = generateSessionCode();

  const { data, error } = await sb
    .from('test_sessions')
    .insert({
      session_code: sessionCode,
      status: 'in_progress',
      current_question_index: 0,
      total_questions: questions.length,
      user_agent: userAgent
    })
    .select('*')
    .single();

  if (error) throw new Error(`Không thể tạo phiên làm bài trên Supabase: ${error.message}`);
  return data;
}

async function getSessionByCode(sessionCode) {
  const sb = getSupabase();

  const { data: session, error: sErr } = await sb
    .from('test_sessions')
    .select('*')
    .eq('session_code', sessionCode)
    .maybeSingle();

  if (sErr) throw new Error(sErr.message);
  if (!session) return null;

  const { data: rawAnswers } = await sb
    .from('answers')
    .select('question_id, likert_value, questions(order_index)')
    .eq('session_id', session.id);

  const answers = (rawAnswers || [])
    .map((a) => ({
      question_id: a.question_id,
      likert_value: a.likert_value,
      order_index: a.questions ? a.questions.order_index : 0
    }))
    .sort((x, y) => x.order_index - y.order_index);

  let participant = null;
  if (session.participant_id) {
    const { data: pData } = await sb
      .from('participants')
      .select('*')
      .eq('id', session.participant_id)
      .maybeSingle();
    participant = pData || null;
  }

  const { data: resultRow } = await sb
    .from('mbti_results')
    .select('*')
    .eq('session_id', session.id)
    .maybeSingle();

  let result = null;
  if (resultRow) {
    result = {
      ...resultRow,
      dimension_scores_json:
        typeof resultRow.dimension_scores_json === 'string'
          ? resultRow.dimension_scores_json
          : JSON.stringify(resultRow.dimension_scores_json || {})
    };
  }

  return {
    session,
    answers,
    participant,
    result
  };
}

async function saveSessionProgress(sessionCode, { currentQuestionIndex, answers }) {
  const sb = getSupabase();
  const { data: session } = await sb
    .from('test_sessions')
    .select('*')
    .eq('session_code', sessionCode)
    .maybeSingle();

  if (!session) return null;

  if (typeof currentQuestionIndex === 'number' && currentQuestionIndex >= 0) {
    await sb
      .from('test_sessions')
      .update({
        current_question_index: currentQuestionIndex,
        updated_at: new Date().toISOString()
      })
      .eq('id', session.id);
  }

  if (Array.isArray(answers) && answers.length > 0) {
    const validRows = answers
      .map((item) => ({
        session_id: session.id,
        question_id: Number(item.questionId),
        likert_value: Number(item.likertValue),
        updated_at: new Date().toISOString()
      }))
      .filter(
        (r) => Number.isInteger(r.question_id) && Number.isInteger(r.likert_value) && r.likert_value >= 1 && r.likert_value <= 5
      );

    if (validRows.length > 0) {
      const { error } = await sb
        .from('answers')
        .upsert(validRows, { onConflict: 'session_id,question_id' });
      if (error) throw new Error(`Lỗi lưu tiến trình đáp án Supabase: ${error.message}`);
    }
  }

  return getSessionByCode(sessionCode);
}

async function completeSessionWithParticipantAndResult({
  sessionCode,
  participantData,
  answersMap,
  calculatedResult,
  userAgent
}) {
  const sb = getSupabase();
  const questions = await getAllActiveQuestions();

  let { data: session } = await sb
    .from('test_sessions')
    .select('*')
    .eq('session_code', sessionCode)
    .maybeSingle();

  if (!session) {
    const { data: created, error: cErr } = await sb
      .from('test_sessions')
      .insert({
        session_code: sessionCode || generateSessionCode(),
        status: 'in_progress',
        current_question_index: questions.length - 1,
        total_questions: questions.length,
        user_agent: userAgent || null
      })
      .select('*')
      .single();
    if (cErr) throw new Error(cErr.message);
    session = created;
  }

  const { data: existingResult } = await sb
    .from('mbti_results')
    .select('id')
    .eq('session_id', session.id)
    .maybeSingle();

  if (existingResult && session.participant_id) {
    return getSessionByCode(session.session_code);
  }

  // 1. Lưu Participant (Thông tin học sinh THPT)
  const { data: participant, error: pErr } = await sb
    .from('participants')
    .insert({
      full_name: participantData.fullName.trim(),
      school: participantData.school ? participantData.school.trim() : null,
      email: participantData.email.trim().toLowerCase(),
      phone: participantData.phone ? participantData.phone.trim() : null,
      birth_year: participantData.birthYear ? Number(participantData.birthYear) : null,
      major: participantData.major ? participantData.major.trim() : null,
      student_code: participantData.studentCode ? participantData.studentCode.trim() : null,
      faculty: participantData.faculty ? participantData.faculty.trim() : null,
      academic_year: participantData.academicYear ? participantData.academicYear.trim() : null,
      privacy_consent: Boolean(participantData.privacyConsent),
      guardian_consent: Boolean(participantData.guardianConsent)
    })
    .select('*')
    .single();

  if (pErr) throw new Error(`Lỗi lưu người tham gia trên Supabase: ${pErr.message}`);

  // 2. Lưu toàn bộ 60 Answers
  const answerPayload = questions.map((q) => ({
    session_id: session.id,
    question_id: q.id,
    likert_value: Number(answersMap[q.id] ?? answersMap[String(q.id)]),
    updated_at: new Date().toISOString()
  }));

  const { error: aErr } = await sb
    .from('answers')
    .upsert(answerPayload, { onConflict: 'session_id,question_id' });
  if (aErr) throw new Error(`Lỗi lưu câu trả lời trên Supabase: ${aErr.message}`);

  // 3. Lưu MBTI Result
  const { error: rErr } = await sb.from('mbti_results').insert({
    session_id: session.id,
    participant_id: participant.id,
    mbti_code: calculatedResult.mbtiCode,
    personality_name: calculatedResult.personalityName,
    e_percentage: calculatedResult.ePct,
    i_percentage: calculatedResult.iPct,
    s_percentage: calculatedResult.sPct,
    n_percentage: calculatedResult.nPct,
    t_percentage: calculatedResult.tPct,
    f_percentage: calculatedResult.fPct,
    j_percentage: calculatedResult.jPct,
    p_percentage: calculatedResult.pPct,
    dimension_scores_json: calculatedResult.breakdown
  });
  if (rErr) throw new Error(`Lỗi lưu kết quả MBTI trên Supabase: ${rErr.message}`);

  // 4. Cập nhật trạng thái Test Session -> completed
  const nowIso = new Date().toISOString();
  await sb
    .from('test_sessions')
    .update({
      participant_id: participant.id,
      status: 'completed',
      current_question_index: questions.length - 1,
      completed_at: nowIso,
      updated_at: nowIso
    })
    .eq('id', session.id);

  return getSessionByCode(session.session_code);
}

async function getDatabaseOverview() {
  const sb = getSupabase();
  await ensureQuestionsSeeded(sb);

  const [
    { data: participants = [], count: pCount = 0 },
    { data: questions = [], count: qCount = 0 },
    { data: rawSessions = [], count: sCount = 0 },
    { data: rawAnswers = [], count: aCount = 0 },
    { data: rawResults = [], count: rCount = 0 }
  ] = await Promise.all([
    sb.from('participants').select('*', { count: 'exact' }).order('id', { ascending: false }).limit(200),
    sb.from('questions').select('*', { count: 'exact' }).order('order_index', { ascending: true }),
    sb
      .from('test_sessions')
      .select('*, participants(full_name, email), mbti_results(mbti_code)', { count: 'exact' })
      .order('id', { ascending: false })
      .limit(200),
    sb
      .from('answers')
      .select('*, test_sessions(session_code), questions(order_index, dimension, target_pole, content)', { count: 'exact' })
      .order('id', { ascending: false })
      .limit(500),
    sb
      .from('mbti_results')
      .select('*, test_sessions(session_code, started_at, completed_at), participants(full_name, school, email, phone, birth_year, major)', { count: 'exact' })
      .order('id', { ascending: false })
      .limit(200)
  ]);

  const testSessions = (rawSessions || []).map((ts) => {
    const mr = Array.isArray(ts.mbti_results) ? ts.mbti_results[0] : ts.mbti_results;
    return {
      id: ts.id,
      session_code: ts.session_code,
      participant_id: ts.participant_id,
      participant_name: ts.participants?.full_name || null,
      participant_email: ts.participants?.email || null,
      status: ts.status,
      current_question_index: ts.current_question_index,
      total_questions: ts.total_questions,
      mbti_code: mr?.mbti_code || null,
      started_at: ts.started_at,
      completed_at: ts.completed_at
    };
  });

  const answers = (rawAnswers || []).map((a) => ({
    id: a.id,
    session_id: a.session_id,
    session_code: a.test_sessions?.session_code || '',
    question_id: a.question_id,
    order_index: a.questions?.order_index || 0,
    dimension: a.questions?.dimension || '',
    target_pole: a.questions?.target_pole || '',
    likert_value: a.likert_value,
    question_content: a.questions?.content || '',
    updated_at: a.updated_at
  }));

  const mbtiResults = (rawResults || []).map((mr) => ({
    id: mr.id,
    session_id: mr.session_id,
    session_code: mr.test_sessions?.session_code || '',
    participant_id: mr.participant_id,
    full_name: mr.participants?.full_name || '',
    school: mr.participants?.school || null,
    email: mr.participants?.email || '',
    phone: mr.participants?.phone || null,
    birth_year: mr.participants?.birth_year || null,
    major: mr.participants?.major || null,
    mbti_code: mr.mbti_code,
    personality_name: mr.personality_name,
    e_percentage: mr.e_percentage,
    i_percentage: mr.i_percentage,
    s_percentage: mr.s_percentage,
    n_percentage: mr.n_percentage,
    t_percentage: mr.t_percentage,
    f_percentage: mr.f_percentage,
    j_percentage: mr.j_percentage,
    p_percentage: mr.p_percentage,
    started_at: mr.test_sessions?.started_at || null,
    completed_at: mr.test_sessions?.completed_at || mr.created_at,
    created_at: mr.created_at
  }));

  return {
    mode: 'supabase',
    dbPath: `Supabase PostgreSQL (${process.env.SUPABASE_URL})`,
    mediaBucketUrl: getMediaBaseUrl(),
    counts: {
      participants: pCount || 0,
      questions: qCount || 0,
      test_sessions: sCount || 0,
      answers: aCount || 0,
      mbti_results: rCount || 0
    },
    tableSchemas: [
      { name: 'mbti_results', sql: '-- Bảng PostgreSQL: public.mbti_results (Xem chi tiết tại database/supabase_schema.sql)' },
      { name: 'participants', sql: '-- Bảng PostgreSQL: public.participants (Xem chi tiết tại database/supabase_schema.sql)' },
      { name: 'test_sessions', sql: '-- Bảng PostgreSQL: public.test_sessions (Xem chi tiết tại database/supabase_schema.sql)' },
      { name: 'answers', sql: '-- Bảng PostgreSQL: public.answers (Xem chi tiết tại database/supabase_schema.sql)' },
      { name: 'questions', sql: '-- Bảng PostgreSQL: public.questions (Xem chi tiết tại database/supabase_schema.sql)' }
    ],
    tables: {
      participants: participants || [],
      questions: questions || [],
      test_sessions: testSessions,
      answers,
      mbti_results: mbtiResults
    }
  };
}

async function getExcelExportData() {
  const sb = getSupabase();
  const questions = await getAllActiveQuestions();

  const { data: rawResults = [] } = await sb
    .from('mbti_results')
    .select('*, test_sessions(id, session_code, started_at, completed_at), participants(full_name, school, email, phone, birth_year, major, privacy_consent, guardian_consent)')
    .order('id', { ascending: false });

  const summaryRows = (rawResults || []).map((mr) => ({
    result_id: mr.id,
    session_id: mr.session_id,
    session_code: mr.test_sessions?.session_code || '',
    full_name: mr.participants?.full_name || '',
    school: mr.participants?.school || '',
    email: mr.participants?.email || '',
    phone: mr.participants?.phone || '',
    birth_year: mr.participants?.birth_year || '',
    major: mr.participants?.major || '',
    privacy_consent: mr.participants?.privacy_consent ? 1 : 0,
    guardian_consent: mr.participants?.guardian_consent ? 1 : 0,
    mbti_code: mr.mbti_code,
    personality_name: mr.personality_name,
    e_percentage: mr.e_percentage,
    i_percentage: mr.i_percentage,
    s_percentage: mr.s_percentage,
    n_percentage: mr.n_percentage,
    t_percentage: mr.t_percentage,
    f_percentage: mr.f_percentage,
    j_percentage: mr.j_percentage,
    p_percentage: mr.p_percentage,
    started_at: mr.test_sessions?.started_at || '',
    completed_at: mr.test_sessions?.completed_at || mr.created_at || ''
  }));

  const sessionIds = summaryRows.map((s) => s.session_id).filter(Boolean);
  let allCompletedAnswers = [];

  if (sessionIds.length > 0) {
    const { data: ansData = [] } = await sb
      .from('answers')
      .select('session_id, likert_value, questions(order_index)')
      .in('session_id', sessionIds);

    allCompletedAnswers = (ansData || []).map((a) => ({
      session_id: a.session_id,
      order_index: a.questions?.order_index || 0,
      likert_value: a.likert_value
    }));
  }

  return {
    summaryRows,
    questions,
    allCompletedAnswers
  };
}

module.exports = {
  isSupabaseConfigured,
  getMediaBaseUrl,
  getAllActiveQuestions,
  createTestSession,
  getSessionByCode,
  saveSessionProgress,
  completeSessionWithParticipantAndResult,
  getDatabaseOverview,
  getExcelExportData
};
