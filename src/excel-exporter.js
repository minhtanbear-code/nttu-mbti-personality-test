// Xuất và đồng bộ dữ liệu người tham gia & kết quả MBTI ra file Microsoft Excel (.xlsx)
// Hỗ trợ cả hai chế độ: Supabase Cloud (trên Vercel Serverless) & SQLite Local (trên máy cá nhân)
const fs = require('node:fs');
const path = require('node:path');
const ExcelJS = require('exceljs');
const dataStore = require('./data-store');

const EXCEL_DIR = path.join(__dirname, '..', 'database');
const EXCEL_FILE_PATH = path.join(EXCEL_DIR, 'Danh_sach_ket_qua_MBTI_NTTU.xlsx');

function styleHeaderRow(worksheet) {
  const headerRow = worksheet.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = {
      name: 'Arial',
      size: 11,
      bold: true,
      color: { argb: 'FFFFFFFF' }
    };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF00529C' }
    };
    cell.alignment = {
      vertical: 'middle',
      horizontal: 'center',
      wrapText: true
    };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FF003D75' } },
      left: { style: 'thin', color: { argb: 'FF003D75' } },
      bottom: { style: 'thin', color: { argb: 'FF003D75' } },
      right: { style: 'thin', color: { argb: 'FF003D75' } }
    };
  });

  worksheet.views = [{ state: 'frozen', ySplit: 1 }];
}

function styleDataRows(worksheet) {
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    row.height = 22;
    const isEven = rowNumber % 2 === 0;
    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.font = { name: 'Arial', size: 10 };
      cell.alignment = { vertical: 'middle', wrapText: false };
      if (isEven) {
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFF8FAFC' }
        };
      }
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
      };
    });
  });
}

async function buildExcelWorkbook() {
  const { summaryRows, questions, allCompletedAnswers } = await dataStore.getExcelExportData();
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'NTTU Personality Test System';
  workbook.created = new Date();

  // ==================== SHEET 1: TỔNG HỢP SINH VIÊN & KẾT QUẢ ====================
  const sheetSummary = workbook.addWorksheet('1. Tổng hợp Kết quả', {
    properties: { tabColor: { argb: 'FF00529C' } }
  });

  sheetSummary.columns = [
    { header: 'STT', key: 'stt', width: 7 },
    { header: 'Mã phiên', key: 'session_code', width: 24 },
    { header: 'Họ và tên', key: 'full_name', width: 26 },
    { header: 'Trường THPT', key: 'school', width: 32 },
    { header: 'Email', key: 'email', width: 28 },
    { header: 'Số điện thoại', key: 'phone', width: 16 },
    { header: 'Năm sinh', key: 'birth_year', width: 12 },
    { header: 'Ngành học mong muốn', key: 'major', width: 32 },
    { header: 'Đồng ý bảo mật', key: 'privacy_consent', width: 16 },
    { header: 'Xác nhận giám hộ', key: 'guardian_consent', width: 18 },
    { header: 'Mã MBTI', key: 'mbti_code', width: 12 },
    { header: 'Nhóm tính cách', key: 'personality_name', width: 24 },
    { header: '% E', key: 'e_percentage', width: 9 },
    { header: '% I', key: 'i_percentage', width: 9 },
    { header: '% S', key: 's_percentage', width: 9 },
    { header: '% N', key: 'n_percentage', width: 9 },
    { header: '% T', key: 't_percentage', width: 9 },
    { header: '% F', key: 'f_percentage', width: 9 },
    { header: '% J', key: 'j_percentage', width: 9 },
    { header: '% P', key: 'p_percentage', width: 9 },
    { header: 'Bắt đầu lúc', key: 'started_at', width: 21 },
    { header: 'Hoàn thành lúc', key: 'completed_at', width: 21 }
  ];

  summaryRows.forEach((r, idx) => {
    sheetSummary.addRow({
      stt: idx + 1,
      session_code: r.session_code,
      full_name: r.full_name,
      school: r.school || '',
      email: r.email,
      phone: r.phone || '',
      birth_year: r.birth_year || '',
      major: r.major || '',
      privacy_consent: r.privacy_consent ? 'Có' : 'Không',
      guardian_consent: r.guardian_consent ? 'Có' : 'Không áp dụng',
      mbti_code: r.mbti_code,
      personality_name: r.personality_name,
      e_percentage: r.e_percentage,
      i_percentage: r.i_percentage,
      s_percentage: r.s_percentage,
      n_percentage: r.n_percentage,
      t_percentage: r.t_percentage,
      f_percentage: r.f_percentage,
      j_percentage: r.j_percentage,
      p_percentage: r.p_percentage,
      started_at: r.started_at || '',
      completed_at: r.completed_at || ''
    });
  });

  styleHeaderRow(sheetSummary);
  styleDataRows(sheetSummary);
  sheetSummary.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: sheetSummary.columns.length }
  };

  // ==================== SHEET 2: MA TRẬN ĐIỂM 60 CÂU THEO SINH VIÊN ====================
  const answerLookup = new Map();
  for (const ans of allCompletedAnswers) {
    answerLookup.set(`${ans.session_id}_${ans.order_index}`, ans.likert_value);
  }

  const sheetMatrix = workbook.addWorksheet('2. Bảng điểm 60 câu', {
    properties: { tabColor: { argb: 'FFED1C24' } }
  });

  const matrixCols = [
    { header: 'STT', key: 'stt', width: 7 },
    { header: 'Mã phiên', key: 'session_code', width: 22 },
    { header: 'Họ và tên', key: 'full_name', width: 24 },
    { header: 'Trường THPT', key: 'school', width: 26 },
    { header: 'Email', key: 'email', width: 26 },
    { header: 'Số điện thoại', key: 'phone', width: 15 },
    { header: 'Năm sinh', key: 'birth_year', width: 11 },
    { header: 'Ngành học mong muốn', key: 'major', width: 28 },
    { header: 'Mã MBTI', key: 'mbti_code', width: 11 }
  ];

  for (const q of questions) {
    matrixCols.push({
      header: `Câu ${q.order_index}`,
      key: `q_${q.order_index}`,
      width: 9
    });
  }
  sheetMatrix.columns = matrixCols;

  summaryRows.forEach((s, idx) => {
    const rowObj = {
      stt: idx + 1,
      session_code: s.session_code,
      full_name: s.full_name,
      school: s.school || '',
      email: s.email,
      phone: s.phone || '',
      birth_year: s.birth_year || '',
      major: s.major || '',
      mbti_code: s.mbti_code
    };
    for (const q of questions) {
      const val = answerLookup.get(`${s.session_id}_${q.order_index}`);
      rowObj[`q_${q.order_index}`] = val !== undefined ? val : '';
    }
    sheetMatrix.addRow(rowObj);
  });

  styleHeaderRow(sheetMatrix);
  styleDataRows(sheetMatrix);

  // ==================== SHEET 3: BỘ 60 CÂU HỎI CHUẨN ====================
  const sheetQuestions = workbook.addWorksheet('3. Bộ 60 câu hỏi', {
    properties: { tabColor: { argb: 'FFB39741' } }
  });

  sheetQuestions.columns = [
    { header: 'Câu số', key: 'order_index', width: 10 },
    { header: 'Nhóm bảng', key: 'question_group', width: 14 },
    { header: 'Nội dung câu hỏi', key: 'content', width: 68 },
    { header: 'Cặp MBTI', key: 'dimension', width: 14 },
    { header: 'Cực đánh giá', key: 'target_pole', width: 14 }
  ];

  questions.forEach((q) => {
    sheetQuestions.addRow({
      order_index: q.order_index,
      question_group: q.question_group,
      content: q.content,
      dimension: q.dimension,
      target_pole: q.target_pole
    });
  });

  styleHeaderRow(sheetQuestions);
  styleDataRows(sheetQuestions);

  return workbook;
}

async function generateExcelBuffer() {
  const wb = await buildExcelWorkbook();
  const buf = await wb.xlsx.writeBuffer();
  return Buffer.from(buf);
}

async function syncLocalExcelFile() {
  // Trên Vercel Serverless không ghi file cố định xuống ổ đĩa mà tải trực tiếp qua /api/export-excel
  if (process.env.VERCEL) {
    return { ok: true, path: '/api/export-excel (Cloud Direct Download)' };
  }

  try {
    if (!fs.existsSync(EXCEL_DIR)) {
      fs.mkdirSync(EXCEL_DIR, { recursive: true });
    }
    const wb = await buildExcelWorkbook();
    await wb.xlsx.writeFile(EXCEL_FILE_PATH);
    return { ok: true, path: EXCEL_FILE_PATH };
  } catch (err) {
    console.warn('[Excel Sync Warning]', err.message);
    return { ok: false, error: err.message, path: EXCEL_FILE_PATH };
  }
}

module.exports = {
  EXCEL_FILE_PATH,
  generateExcelBuffer,
  syncLocalExcelFile
};
