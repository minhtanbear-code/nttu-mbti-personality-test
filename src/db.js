// Quản lý kết nối SQLite Local & truy vấn cho 5 bảng dữ liệu liên kết
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { MBTI_QUESTIONS } = require('./data/questions');

const DB_DIR = path.join(__dirname, '..', 'database');
const DB_PATH = path.join(DB_DIR, 'nttu_mbti.sqlite');
const SCHEMA_PATH = path.join(DB_DIR, 'schema.sql');

let dbInstance = null;

function getDb() {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');

  const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schemaSql);

  ensureParticipantColumns(db);
  seedQuestionsIfNeeded(db);

  dbInstance = db;
  return db;
}

function ensureParticipantColumns(db) {
  const cols = db.prepare('PRAGMA table_info(participants)').all().map((c) => c.name);
  const additions = [
    ['school', 'TEXT DEFAULT NULL'],
    ['phone', 'TEXT DEFAULT NULL'],
    ['birth_year', 'INTEGER DEFAULT NULL'],
    ['guardian_consent', 'INTEGER NOT NULL DEFAULT 0']
  ];
  for (const [colName, colDef] of additions) {
    if (!cols.includes(colName)) {
      db.exec(`ALTER TABLE participants ADD COLUMN ${colName} ${colDef}`);
    }
  }
}

function seedQuestionsIfNeeded(db) {
  db.exec('BEGIN');
  try {
    const upsert = db.prepare(`
      INSERT INTO questions (order_index, question_group, content, dimension, target_pole, is_active)
      VALUES (?, ?, ?, ?, ?, 1)
      ON CONFLICT(order_index) DO UPDATE SET
        question_group = excluded.question_group,
        content = excluded.content,
        dimension = excluded.dimension,
        target_pole = excluded.target_pole,
        is_active = 1
    `);

    for (const q of MBTI_QUESTIONS) {
      upsert.run(q.order_index, q.question_group || 'Bảng A', q.content, q.dimension, q.target_pole);
    }

    // Vô hiệu hóa câu hỏi nằm ngoài danh sách 54 câu của tài liệu nếu có
    db.prepare('UPDATE questions SET is_active = 0 WHERE order_index > ?').run(MBTI_QUESTIONS.length);

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function generateSessionCode() {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `NTTU-${datePart}-${randPart}`;
}

function getAllActiveQuestions() {
  const db = getDb();
  return db
    .prepare(
      'SELECT id, order_index, question_group, content, dimension, target_pole FROM questions WHERE is_active = 1 ORDER BY order_index ASC'
    )
    .all();
}

function createTestSession(userAgent = null) {
  const db = getDb();
  const questions = getAllActiveQuestions();
  let sessionCode = generateSessionCode();

  // Đảm bảo không trùng mã phiên
  while (db.prepare('SELECT id FROM test_sessions WHERE session_code = ?').get(sessionCode)) {
    sessionCode = generateSessionCode();
  }

  const info = db
    .prepare(
      `INSERT INTO test_sessions (session_code, status, current_question_index, total_questions, user_agent)
       VALUES (?, 'in_progress', 0, ?, ?)`
    )
    .run(sessionCode, questions.length, userAgent);

  return db.prepare('SELECT * FROM test_sessions WHERE id = ?').get(info.lastInsertRowid);
}

function getSessionByCode(sessionCode) {
  const db = getDb();
  const session = db
    .prepare('SELECT * FROM test_sessions WHERE session_code = ?')
    .get(sessionCode);
  if (!session) return null;

  const answers = db
    .prepare(
      `SELECT a.question_id, a.likert_value, q.order_index
       FROM answers a
       JOIN questions q ON q.id = a.question_id
       WHERE a.session_id = ?
       ORDER BY q.order_index ASC`
    )
    .all(session.id);

  let participant = null;
  if (session.participant_id) {
    participant = db
      .prepare('SELECT * FROM participants WHERE id = ?')
      .get(session.participant_id);
  }

  const result = db
    .prepare('SELECT * FROM mbti_results WHERE session_id = ?')
    .get(session.id);

  return {
    session,
    answers,
    participant,
    result
  };
}

function saveSessionProgress(sessionCode, { currentQuestionIndex, answers }) {
  const db = getDb();
  const session = db
    .prepare('SELECT * FROM test_sessions WHERE session_code = ?')
    .get(sessionCode);

  if (!session) {
    return null;
  }

  db.exec('BEGIN');
  try {
    if (typeof currentQuestionIndex === 'number' && currentQuestionIndex >= 0) {
      db.prepare(
        `UPDATE test_sessions
         SET current_question_index = ?, updated_at = datetime('now', 'localtime')
         WHERE id = ?`
      ).run(currentQuestionIndex, session.id);
    }

    if (Array.isArray(answers) && answers.length > 0) {
      const upsertAnswer = db.prepare(`
        INSERT INTO answers (session_id, question_id, likert_value, answered_at, updated_at)
        VALUES (?, ?, ?, datetime('now', 'localtime'), datetime('now', 'localtime'))
        ON CONFLICT(session_id, question_id) DO UPDATE SET
          likert_value = excluded.likert_value,
          updated_at = datetime('now', 'localtime')
      `);

      for (const item of answers) {
        const qid = Number(item.questionId);
        const val = Number(item.likertValue);
        if (Number.isInteger(qid) && Number.isInteger(val) && val >= 1 && val <= 5) {
          upsertAnswer.run(session.id, qid, val);
        }
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return getSessionByCode(sessionCode);
}

function completeSessionWithParticipantAndResult({
  sessionCode,
  participantData,
  answersMap,
  calculatedResult,
  userAgent
}) {
  const db = getDb();
  let session = db
    .prepare('SELECT * FROM test_sessions WHERE session_code = ?')
    .get(sessionCode);

  const questions = getAllActiveQuestions();

  db.exec('BEGIN');
  try {
    if (!session) {
      const info = db
        .prepare(
          `INSERT INTO test_sessions (session_code, status, current_question_index, total_questions, user_agent)
           VALUES (?, 'in_progress', ?, ?, ?)`
        )
        .run(sessionCode || generateSessionCode(), questions.length - 1, questions.length, userAgent || null);
      session = db.prepare('SELECT * FROM test_sessions WHERE id = ?').get(info.lastInsertRowid);
    }

    // Nếu phiên đã hoàn thành trước đó, trả về kết quả hiện có để tránh ghi trùng
    const existingResult = db
      .prepare('SELECT * FROM mbti_results WHERE session_id = ?')
      .get(session.id);
    if (existingResult && session.participant_id) {
      db.exec('COMMIT');
      return getSessionByCode(session.session_code);
    }

    // 1. Lưu Participant (Thông tin học sinh THPT)
    const pInfo = db
      .prepare(
        `INSERT INTO participants (
           full_name, school, email, phone, birth_year, major,
           student_code, faculty, academic_year, privacy_consent, guardian_consent
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        participantData.fullName.trim(),
        participantData.school ? participantData.school.trim() : null,
        participantData.email.trim().toLowerCase(),
        participantData.phone ? participantData.phone.trim() : null,
        participantData.birthYear ? Number(participantData.birthYear) : null,
        participantData.major ? participantData.major.trim() : null,
        participantData.studentCode ? participantData.studentCode.trim() : null,
        participantData.faculty ? participantData.faculty.trim() : null,
        participantData.academicYear ? participantData.academicYear.trim() : null,
        participantData.privacyConsent ? 1 : 0,
        participantData.guardianConsent ? 1 : 0
      );
    const participantId = Number(pInfo.lastInsertRowid);

    // 2. Lưu toàn bộ Answers MBTI
    const upsertAnswer = db.prepare(`
      INSERT INTO answers (session_id, question_id, likert_value, answered_at, updated_at)
      VALUES (?, ?, ?, datetime('now', 'localtime'), datetime('now', 'localtime'))
      ON CONFLICT(session_id, question_id) DO UPDATE SET
        likert_value = excluded.likert_value,
        updated_at = datetime('now', 'localtime')
    `);

    for (const q of questions) {
      const val = Number(answersMap[q.id] ?? answersMap[String(q.id)]);
      upsertAnswer.run(session.id, q.id, val);
    }

    // 3. Lưu MBTI Result
    db.prepare(
      `INSERT INTO mbti_results (
         session_id, participant_id, mbti_code, personality_name,
         e_percentage, i_percentage, s_percentage, n_percentage,
         t_percentage, f_percentage, j_percentage, p_percentage,
         dimension_scores_json
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      session.id,
      participantId,
      calculatedResult.mbtiCode,
      calculatedResult.personalityName,
      calculatedResult.ePct,
      calculatedResult.iPct,
      calculatedResult.sPct,
      calculatedResult.nPct,
      calculatedResult.tPct,
      calculatedResult.fPct,
      calculatedResult.jPct,
      calculatedResult.pPct,
      JSON.stringify(calculatedResult.breakdown)
    );

    // 4. Cập nhật Test Session -> completed
    db.prepare(
      `UPDATE test_sessions
       SET participant_id = ?,
           status = 'completed',
           current_question_index = ?,
           completed_at = datetime('now', 'localtime'),
           updated_at = datetime('now', 'localtime')
       WHERE id = ?`
    ).run(participantId, questions.length - 1, session.id);

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return getSessionByCode(session.session_code);
}

function getLocalDatabaseOverview() {
  const db = getDb();

  const participants = db
    .prepare('SELECT * FROM participants ORDER BY id DESC LIMIT 200')
    .all();

  const questions = db
    .prepare('SELECT * FROM questions ORDER BY order_index ASC')
    .all();

  const testSessions = db
    .prepare(
      `SELECT ts.*,
              p.full_name AS participant_name,
              p.email AS participant_email,
              (SELECT COUNT(*) FROM answers a WHERE a.session_id = ts.id) AS answered_count,
              mr.mbti_code
       FROM test_sessions ts
       LEFT JOIN participants p ON p.id = ts.participant_id
       LEFT JOIN mbti_results mr ON mr.session_id = ts.id
       ORDER BY ts.id DESC
       LIMIT 200`
    )
    .all();

  const answers = db
    .prepare(
      `SELECT a.*,
              ts.session_code,
              q.order_index,
              q.dimension,
              q.target_pole,
              q.content AS question_content
       FROM answers a
       JOIN test_sessions ts ON ts.id = a.session_id
       JOIN questions q ON q.id = a.question_id
       ORDER BY a.id DESC
       LIMIT 500`
    )
    .all();

  const mbtiResults = db
    .prepare(
      `SELECT mr.*,
              ts.session_code,
              p.full_name,
              p.school,
              p.email,
              p.phone,
              p.birth_year,
              p.major
       FROM mbti_results mr
       JOIN test_sessions ts ON ts.id = mr.session_id
       JOIN participants p ON p.id = mr.participant_id
       ORDER BY mr.id DESC
       LIMIT 200`
    )
    .all();

  const counts = {
    participants: db.prepare('SELECT COUNT(*) AS c FROM participants').get().c,
    questions: db.prepare('SELECT COUNT(*) AS c FROM questions').get().c,
    test_sessions: db.prepare('SELECT COUNT(*) AS c FROM test_sessions').get().c,
    answers: db.prepare('SELECT COUNT(*) AS c FROM answers').get().c,
    mbti_results: db.prepare('SELECT COUNT(*) AS c FROM mbti_results').get().c
  };

  const tableSchemas = db
    .prepare(
      `SELECT name, sql FROM sqlite_master
       WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
       ORDER BY name ASC`
    )
    .all();

  return {
    dbPath: DB_PATH,
    counts,
    tableSchemas,
    tables: {
      participants,
      questions,
      test_sessions: testSessions,
      answers,
      mbti_results: mbtiResults
    }
  };
}

module.exports = {
  DB_PATH,
  getDb,
  getAllActiveQuestions,
  createTestSession,
  getSessionByCode,
  saveSessionProgress,
  completeSessionWithParticipantAndResult,
  getLocalDatabaseOverview
};
