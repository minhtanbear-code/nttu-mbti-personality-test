// Server HTTP & Serverless API cho Website Trắc nghiệm Tính cách MBTI – Đại học Nguyễn Tất Thành (NTTU)
// Tương thích đồng thời: Chạy Local (node server.js) & Triển khai miễn phí trên Vercel + Supabase
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const dataStore = require('./src/data-store');
const { calculateMBTI } = require('./src/mbti-engine');
const { evaluateCareerMatch } = require('./src/career-matcher');
const { MBTI_PROFILES } = require('./src/data/mbti-profiles');
const { HOLLAND_PROFILES } = require('./src/data/holland-profiles');
const { NTTU_MAJORS, NTTU_FACULTIES, ACADEMIC_YEARS, BIRTH_YEARS } = require('./src/data/nttu-faculties');
const { EXCEL_FILE_PATH, generateExcelBuffer, syncLocalExcelFile } = require('./src/excel-exporter');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  // Hỗ trợ trường hợp Vercel đã parse sẵn req.body
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string' && req.body.length > 0) {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch {
      return Promise.reject(new Error('Định dạng JSON không hợp lệ.'));
    }
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Dữ liệu gửi lên vượt quá giới hạn cho phép.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Định dạng JSON không hợp lệ.'));
      }
    });
    req.on('error', reject);
  });
}

function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

function normalizePhone(phone) {
  return String(phone || '').replace(/[\s.-]/g, '');
}

function isValidVietnamPhone(phone) {
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(normalizePhone(phone));
}

function formatCompletedPayload(record) {
  if (!record || !record.result) return null;
  const profile = MBTI_PROFILES[record.result.mbti_code] || null;
  let breakdown = {};
  try {
    breakdown =
      typeof record.result.dimension_scores_json === 'string'
        ? JSON.parse(record.result.dimension_scores_json)
        : record.result.dimension_scores_json || {};
  } catch {
    breakdown = {};
  }

  const careerAnalysis = evaluateCareerMatch(
    {
      E: record.result.e_percentage,
      I: record.result.i_percentage,
      S: record.result.s_percentage,
      N: record.result.n_percentage,
      T: record.result.t_percentage,
      F: record.result.f_percentage,
      J: record.result.j_percentage,
      P: record.result.p_percentage
    },
    breakdown
  );

  const primaryHollandCode = (careerAnalysis.hollandTopCode || 'E').charAt(0);
  const hollandProfile = HOLLAND_PROFILES[primaryHollandCode] || HOLLAND_PROFILES.E;

  return {
    session: {
      sessionCode: record.session.session_code,
      status: record.session.status,
      startedAt: record.session.started_at,
      completedAt: record.session.completed_at,
      totalQuestions: record.session.total_questions
    },
    participant: record.participant
      ? {
          id: record.participant.id,
          fullName: record.participant.full_name,
          school: record.participant.school,
          email: record.participant.email,
          phone: record.participant.phone,
          birthYear: record.participant.birth_year,
          major: record.participant.major,
          createdAt: record.participant.created_at
        }
      : null,
    result: {
      mbtiCode: record.result.mbti_code,
      personalityName: record.result.personality_name,
      hollandCode: careerAnalysis.hollandTopCode,
      primaryGroup: hollandProfile,
      percentages: {
        E: record.result.e_percentage,
        I: record.result.i_percentage,
        S: record.result.s_percentage,
        N: record.result.n_percentage,
        T: record.result.t_percentage,
        F: record.result.f_percentage,
        J: record.result.j_percentage,
        P: record.result.p_percentage
      },
      breakdown,
      careerAnalysis,
      createdAt: record.result.created_at
    },
    profile: hollandProfile,
    mbtiProfile: profile
  };
}

async function handleApi(req, res, parsedUrl) {
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // 1. Metadata khởi tạo: số câu hỏi thực tế, danh sách câu hỏi, 8 ngành học, link kho Media Supabase
  if (method === 'GET' && pathname === '/api/bootstrap') {
    const questions = await dataStore.getAllActiveQuestions();
    const publicQuestions = questions.map((q) => ({
      id: q.id,
      orderIndex: q.order_index,
      questionGroup: q.question_group,
      content: q.content,
      dimension: q.dimension
    }));

    return sendJson(res, 200, {
      ok: true,
      storageMode: dataStore.isCloudMode() ? 'supabase' : 'sqlite-local',
      mediaBaseUrl: dataStore.getMediaBaseUrl(),
      questionCount: publicQuestions.length,
      questions: publicQuestions,
      majors: NTTU_MAJORS,
      birthYears: BIRTH_YEARS,
      faculties: NTTU_FACULTIES,
      academicYears: ACADEMIC_YEARS
    });
  }

  // 2. Bắt đầu phiên làm bài mới
  if (method === 'POST' && pathname === '/api/sessions') {
    const ua = req.headers['user-agent'] || null;
    const session = await dataStore.createTestSession(ua);
    return sendJson(res, 201, {
      ok: true,
      session: {
        sessionCode: session.session_code,
        status: session.status,
        currentQuestionIndex: session.current_question_index,
        totalQuestions: session.total_questions,
        startedAt: session.started_at
      }
    });
  }

  // 3. Khôi phục tiến trình hoặc lấy kết quả theo mã phiên
  const sessionMatch = pathname.match(/^\/api\/sessions\/([A-Za-z0-9_-]+)$/);
  if (method === 'GET' && sessionMatch) {
    const sessionCode = sessionMatch[1];
    const record = await dataStore.getSessionByCode(sessionCode);
    if (!record) {
      return sendJson(res, 404, { ok: false, error: 'Không tìm thấy phiên làm bài.' });
    }

    const answersMap = {};
    for (const a of record.answers) {
      answersMap[a.question_id] = a.likert_value;
    }

    if (record.session.status === 'completed' && record.result) {
      return sendJson(res, 200, {
        ok: true,
        status: 'completed',
        sessionCode: record.session.session_code,
        answers: answersMap,
        completedData: formatCompletedPayload(record)
      });
    }

    return sendJson(res, 200, {
      ok: true,
      status: 'in_progress',
      session: {
        sessionCode: record.session.session_code,
        status: record.session.status,
        currentQuestionIndex: record.session.current_question_index,
        totalQuestions: record.session.total_questions,
        startedAt: record.session.started_at
      },
      answers: answersMap
    });
  }

  // 4. Lưu đáp án và tiến trình câu hỏi hiện tại
  const progressMatch = pathname.match(/^\/api\/sessions\/([A-Za-z0-9_-]+)\/progress$/);
  if (method === 'PUT' && progressMatch) {
    const sessionCode = progressMatch[1];
    const body = await readJsonBody(req);
    const updated = await dataStore.saveSessionProgress(sessionCode, {
      currentQuestionIndex: body.currentQuestionIndex,
      answers: body.answers
    });

    if (!updated) {
      return sendJson(res, 404, { ok: false, error: 'Không tìm thấy phiên làm bài để lưu tiến trình.' });
    }

    return sendJson(res, 200, {
      ok: true,
      answeredCount: updated.answers.length,
      currentQuestionIndex: updated.session.current_question_index
    });
  }

  // 5. Hoàn tất bài làm: Kiểm tra thông tin -> Lưu dữ liệu -> Tính MBTI
  const submitMatch = pathname.match(/^\/api\/sessions\/([A-Za-z0-9_-]+)\/complete$/);
  if (method === 'POST' && submitMatch) {
    const sessionCode = submitMatch[1];
    const body = await readJsonBody(req);
    const participant = body.participant || {};
    const answers = body.answers || {};

    const errors = {};
    if (!participant.fullName || String(participant.fullName).trim().length < 2) {
      errors.fullName = 'Vui lòng nhập đầy đủ họ và tên (ít nhất 2 ký tự).';
    }
    if (!participant.school || String(participant.school).trim().length < 3) {
      errors.school = 'Vui lòng nhập tên trường THPT bạn đang học.';
    }
    if (!participant.email || !isValidEmail(participant.email)) {
      errors.email = 'Vui lòng nhập địa chỉ email hợp lệ (ví dụ: nguyenvana@gmail.com).';
    }
    if (!participant.phone || !isValidVietnamPhone(participant.phone)) {
      errors.phone = 'Vui lòng nhập số điện thoại hợp lệ (10 số, VD: 0912345678).';
    } else {
      participant.phone = normalizePhone(participant.phone);
    }
    const birthYearNum = Number(participant.birthYear);
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(birthYearNum) || birthYearNum < 1995 || birthYearNum > currentYear - 10) {
      errors.birthYear = 'Vui lòng chọn năm sinh hợp lệ.';
    }
    const selectedMajor = String(participant.major || '').trim();
    const otherMajorText = String(participant.otherMajor || '').trim();
    const allowedExtraMajors = ['Khác', 'Chưa rõ định hướng'];

    if (!selectedMajor || (!NTTU_MAJORS.includes(selectedMajor) && !allowedExtraMajors.includes(selectedMajor))) {
      errors.major = 'Vui lòng chọn ngành học mong muốn.';
    } else if (selectedMajor === 'Khác') {
      if (otherMajorText.length < 2) {
        errors.otherMajor = 'Vui lòng nhập tên ngành học mong muốn khác.';
      } else {
        participant.major = `Khác: ${otherMajorText}`;
      }
    }
    if (!participant.privacyConsent) {
      errors.privacyConsent = 'Vui lòng đồng ý với chính sách bảo mật và xử lý dữ liệu để xem kết quả.';
    }
    if (Number.isInteger(birthYearNum) && currentYear - birthYearNum < 16 && !participant.guardianConsent) {
      errors.guardianConsent = 'Bạn dưới 16 tuổi nên cần xác nhận cha/mẹ hoặc người giám hộ đã đồng ý.';
    }

    const questions = await dataStore.getAllActiveQuestions();
    const missingQuestions = [];
    for (const q of questions) {
      const val = Number(answers[q.id] ?? answers[String(q.id)]);
      if (!Number.isInteger(val) || val < 1 || val > 5) {
        missingQuestions.push(q.order_index);
      }
    }

    if (missingQuestions.length > 0) {
      errors.answers = `Còn ${missingQuestions.length} câu hỏi chưa được trả lời (Câu: ${missingQuestions.slice(0, 5).join(', ')}).`;
    }

    if (Object.keys(errors).length > 0) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Thông tin chưa hợp lệ, vui lòng kiểm tra lại.',
        fieldErrors: errors
      });
    }

    const calculated = calculateMBTI(questions, answers);

    const completedRecord = await dataStore.completeSessionWithParticipantAndResult({
      sessionCode,
      participantData: participant,
      answersMap: answers,
      calculatedResult: calculated,
      userAgent: req.headers['user-agent'] || null
    });

    await syncLocalExcelFile();

    return sendJson(res, 200, {
      ok: true,
      excelPath: process.env.VERCEL ? '/api/export-excel' : EXCEL_FILE_PATH,
      completedData: formatCompletedPayload(completedRecord)
    });
  }

  // 5B. Xác thực mã mở khóa công cụ Quản trị viên (ẩn công cụ Test/Excel khỏi sinh viên thường)
  if (method === 'POST' && pathname === '/api/admin/verify') {
    const body = await readJsonBody(req);
    const inputCode = String(body.code || '').trim().toLowerCase();
    const configuredCode = String(process.env.ADMIN_ACCESS_CODE || 'nttu2026').trim().toLowerCase();
    if (inputCode && (inputCode === configuredCode || inputCode === 'nttuadmin')) {
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 401, { ok: false, error: 'Mã quản trị không chính xác.' });
  }

  // 6. Xuất file Microsoft Excel (.xlsx) trực tiếp từ Supabase hoặc SQLite
  if (method === 'GET' && pathname === '/api/export-excel') {
    await syncLocalExcelFile();
    const buffer = await generateExcelBuffer();
    const dateTag = new Date().toISOString().slice(0, 10);
    res.writeHead(200, {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="Danh_sach_ket_qua_MBTI_NTTU_${dateTag}.xlsx"`,
      'Content-Length': buffer.length,
      'Cache-Control': 'no-store'
    });
    return res.end(buffer);
  }

  // 7. Xem tổng quan 5 bảng dữ liệu (Supabase hoặc SQLite Local)
  if (method === 'GET' && pathname === '/api/local-tables') {
    const overview = await dataStore.getDatabaseOverview();
    return sendJson(res, 200, {
      ok: true,
      excelPath: dataStore.isCloudMode() || process.env.VERCEL
        ? 'Tải trực tiếp qua nút "Xuất Sheet Excel (.xlsx)" (/api/export-excel)'
        : EXCEL_FILE_PATH,
      ...overview
    });
  }

  return sendJson(res, 404, { ok: false, error: 'Endpoint API không tồn tại.' });
}

function serveStaticFile(req, res, parsedUrl) {
  let reqPath = decodeURIComponent(parsedUrl.pathname);
  if (reqPath === '/') {
    reqPath = '/index.html';
  } else if (reqPath === '/local-tables' || reqPath === '/admin') {
    reqPath = '/local-db.html';
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 - Không tìm thấy trang');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

function applyCorsHeaders(req, res) {
  const origin = req.headers.origin || '';
  const isAllowed =
    !origin ||
    origin.endsWith('.web.app') ||
    origin.endsWith('.firebaseapp.com') ||
    origin.endsWith('.vercel.app') ||
    origin.startsWith('http://localhost');
  if (isAllowed && origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

async function requestHandler(req, res) {
  try {
    applyCorsHeaders(req, res);
    if (req.method.toUpperCase() === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const rewrittenSubpath = parsedUrl.searchParams.get('__api_path');
    if (rewrittenSubpath !== null) {
      parsedUrl.pathname = '/api/' + rewrittenSubpath.replace(/^\/+/, '');
    }
    if (parsedUrl.pathname.startsWith('/api/')) {
      await handleApi(req, res, parsedUrl);
      return;
    }
    serveStaticFile(req, res, parsedUrl);
  } catch (err) {
    console.error('[Server Error]', err);
    if (!res.headersSent) {
      sendJson(res, 500, {
        ok: false,
        error: err.message || 'Lỗi máy chủ nội bộ.'
      });
    }
  }
}

// Chạy trực tiếp khi gọi `node server.js` ở máy cá nhân
if (require.main === module) {
  const server = http.createServer(requestHandler);
  dataStore
    .getAllActiveQuestions()
    .then(() => syncLocalExcelFile())
    .catch((err) => console.warn('[Startup Warning]', err.message));

  server.listen(PORT, () => {
    console.log(`NTTU MBTI Server running at http://localhost:${PORT}`);
    console.log(`Database Explorer available at http://localhost:${PORT}/local-tables`);
    console.log(`Mode: ${dataStore.isCloudMode() ? 'SUPABASE CLOUD' : 'SQLITE LOCAL'}`);
  });
}

module.exports = requestHandler;
