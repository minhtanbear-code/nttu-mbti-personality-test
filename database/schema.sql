-- ============================================================================
-- HỆ THỐNG CƠ SỞ DỮ LIỆU LOCAL: NTTU PERSONALITY TEST (MBTI)
-- Engine: SQLite (node:sqlite)
-- Gồm 5 bảng liên kết: participants, questions, test_sessions, answers, mbti_results
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Bảng Participant: Thông tin học sinh tham gia (chỉ lưu sau khi hoàn thành câu hỏi)
CREATE TABLE IF NOT EXISTS participants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    school TEXT DEFAULT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT NULL,
    birth_year INTEGER DEFAULT NULL,
    major TEXT DEFAULT NULL,
    student_code TEXT DEFAULT NULL,
    faculty TEXT DEFAULT NULL,
    academic_year TEXT DEFAULT NULL,
    privacy_consent INTEGER NOT NULL DEFAULT 1 CHECK (privacy_consent IN (0, 1)),
    guardian_consent INTEGER NOT NULL DEFAULT 0 CHECK (guardian_consent IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE INDEX IF NOT EXISTS idx_participants_email ON participants(email);
CREATE INDEX IF NOT EXISTS idx_participants_phone ON participants(phone);

-- 2. Bảng Questions: Danh sách 54 câu hỏi nguyên bản từ tài liệu PDF (Bảng A -> Bảng F)
CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_index INTEGER NOT NULL UNIQUE,
    question_group TEXT NOT NULL DEFAULT 'Bảng A',
    content TEXT NOT NULL,
    dimension TEXT NOT NULL CHECK (dimension IN ('EI', 'SN', 'TF', 'JP')),
    target_pole TEXT NOT NULL CHECK (target_pole IN ('E', 'I', 'S', 'N', 'T', 'F', 'J', 'P')),
    is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE INDEX IF NOT EXISTS idx_questions_dimension ON questions(dimension);

-- 3. Bảng Test Sessions: Lịch sử phiên thực hiện bài trắc nghiệm (mã phiên riêng biệt)
CREATE TABLE IF NOT EXISTS test_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_code TEXT NOT NULL UNIQUE,
    participant_id INTEGER DEFAULT NULL,
    status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
    current_question_index INTEGER NOT NULL DEFAULT 0,
    total_questions INTEGER NOT NULL DEFAULT 54,
    user_agent TEXT DEFAULT NULL,
    started_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    completed_at TEXT DEFAULT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_code ON test_sessions(session_code);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON test_sessions(status);

-- 4. Bảng Answers: Câu trả lời của từng người theo thang đánh giá 5 mức (1..5)
CREATE TABLE IF NOT EXISTS answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    likert_value INTEGER NOT NULL CHECK (likert_value BETWEEN 1 AND 5),
    answered_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    UNIQUE (session_id, question_id),
    FOREIGN KEY (session_id) REFERENCES test_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_answers_session ON answers(session_id);

-- 5. Bảng MBTI Results: Kết quả tính cách chi tiết gắn với phiên làm bài và người tham gia
CREATE TABLE IF NOT EXISTS mbti_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL UNIQUE,
    participant_id INTEGER NOT NULL,
    mbti_code TEXT NOT NULL CHECK (length(mbti_code) = 4),
    personality_name TEXT NOT NULL,
    e_percentage INTEGER NOT NULL CHECK (e_percentage BETWEEN 0 AND 100),
    i_percentage INTEGER NOT NULL CHECK (i_percentage BETWEEN 0 AND 100),
    s_percentage INTEGER NOT NULL CHECK (s_percentage BETWEEN 0 AND 100),
    n_percentage INTEGER NOT NULL CHECK (n_percentage BETWEEN 0 AND 100),
    t_percentage INTEGER NOT NULL CHECK (t_percentage BETWEEN 0 AND 100),
    f_percentage INTEGER NOT NULL CHECK (f_percentage BETWEEN 0 AND 100),
    j_percentage INTEGER NOT NULL CHECK (j_percentage BETWEEN 0 AND 100),
    p_percentage INTEGER NOT NULL CHECK (p_percentage BETWEEN 0 AND 100),
    dimension_scores_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (session_id) REFERENCES test_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_results_mbti_code ON mbti_results(mbti_code);
CREATE INDEX IF NOT EXISTS idx_results_participant ON mbti_results(participant_id);
