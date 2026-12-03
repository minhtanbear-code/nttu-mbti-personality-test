// Bộ điều phối dữ liệu Dual-Mode:
// - Tự động dùng Supabase (PostgreSQL + Storage) khi có biến môi trường SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY (trên Vercel)
// - Tự động dùng SQLite Local khi phát triển trên máy cá nhân (localhost)
const fs = require('node:fs');
const path = require('node:path');

// Tự động nạp file .env nếu chạy ở máy cá nhân
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  }
}

const supabaseStore = require('./supabase-store');

function isCloudMode() {
  if (process.env.FORCE_LOCAL_SQLITE === '1') return false;
  return supabaseStore.isSupabaseConfigured();
}

function getLocalStore() {
  return require('./db');
}

async function getAllActiveQuestions() {
  if (isCloudMode()) {
    return supabaseStore.getAllActiveQuestions();
  }
  return getLocalStore().getAllActiveQuestions();
}

async function createTestSession(userAgent) {
  if (isCloudMode()) {
    return supabaseStore.createTestSession(userAgent);
  }
  return getLocalStore().createTestSession(userAgent);
}

async function getSessionByCode(sessionCode) {
  if (isCloudMode()) {
    return supabaseStore.getSessionByCode(sessionCode);
  }
  return getLocalStore().getSessionByCode(sessionCode);
}

async function saveSessionProgress(sessionCode, payload) {
  if (isCloudMode()) {
    return supabaseStore.saveSessionProgress(sessionCode, payload);
  }
  return getLocalStore().saveSessionProgress(sessionCode, payload);
}

async function completeSessionWithParticipantAndResult(payload) {
  if (isCloudMode()) {
    return supabaseStore.completeSessionWithParticipantAndResult(payload);
  }
  return getLocalStore().completeSessionWithParticipantAndResult(payload);
}

async function getDatabaseOverview() {
  if (isCloudMode()) {
    return supabaseStore.getDatabaseOverview();
  }
  const overview = getLocalStore().getLocalDatabaseOverview();
  return {
    mode: 'sqlite-local',
    ...overview
  };
}

async function getExcelExportData() {
  if (isCloudMode()) {
    return supabaseStore.getExcelExportData();
  }
  const db = getLocalStore().getDb();
  const summaryRows = db
    .prepare(
      `SELECT
         mr.id AS result_id,
         ts.id AS session_id,
         ts.session_code,
         p.full_name,
         p.school,
         p.email,
         p.phone,
         p.birth_year,
         p.major,
         p.privacy_consent,
         p.guardian_consent,
         mr.mbti_code,
         mr.personality_name,
         mr.e_percentage,
         mr.i_percentage,
         mr.s_percentage,
         mr.n_percentage,
         mr.t_percentage,
         mr.f_percentage,
         mr.j_percentage,
         mr.p_percentage,
         ts.started_at,
         ts.completed_at
       FROM mbti_results mr
       JOIN test_sessions ts ON ts.id = mr.session_id
       JOIN participants p ON p.id = mr.participant_id
       ORDER BY mr.id DESC`
    )
    .all();

  const questions = db
    .prepare('SELECT id, order_index, question_group, content, dimension, target_pole FROM questions WHERE is_active = 1 ORDER BY order_index ASC')
    .all();

  const allCompletedAnswers = db
    .prepare(
      `SELECT a.session_id, q.order_index, a.likert_value
       FROM answers a
       JOIN questions q ON q.id = a.question_id
       JOIN mbti_results mr ON mr.session_id = a.session_id`
    )
    .all();

  return {
    summaryRows,
    questions,
    allCompletedAnswers
  };
}

module.exports = {
  isCloudMode,
  getMediaBaseUrl: supabaseStore.getMediaBaseUrl,
  getAllActiveQuestions,
  createTestSession,
  getSessionByCode,
  saveSessionProgress,
  completeSessionWithParticipantAndResult,
  getDatabaseOverview,
  getExcelExportData
};
