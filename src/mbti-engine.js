// Công cụ tính toán kết quả MBTI từ 54 câu hỏi nguyên bản trong PDF (Thang 1..5 quy đổi 0đ..4đ)
const { MBTI_PROFILES } = require('./data/mbti-profiles');

const DIMENSION_PAIRS = [
  { key: 'EI', first: 'E', second: 'I', firstLabel: 'Hướng ngoại (Extraversion)', secondLabel: 'Hướng nội (Introversion)' },
  { key: 'SN', first: 'S', second: 'N', firstLabel: 'Giác quan (Sensing)', secondLabel: 'Trực giác (Intuition)' },
  { key: 'TF', first: 'T', second: 'F', firstLabel: 'Lý trí (Thinking)', secondLabel: 'Cảm xúc (Feeling)' },
  { key: 'JP', first: 'J', second: 'P', firstLabel: 'Nguyên tắc (Judging)', secondLabel: 'Linh hoạt (Perceiving)' }
];

/**
 * Tính toán điểm số và nhóm tính cách MBTI từ 54 câu hỏi PDF và đáp án (1..5 -> 0đ..4đ)
 * Sử dụng chuẩn hóa trung bình trên từng cực (Normalized Mean Score) để đảm bảo cân bằng tuyệt đối
 * giữa hai cực ngay cả khi tất cả câu hỏi tự đánh giá đều mang chiều khẳng định ("Tôi...").
 */
function calculateMBTI(questions, answerMap) {
  const getVal = (qid) => {
    if (answerMap instanceof Map) return answerMap.get(qid);
    return answerMap[qid] ?? answerMap[String(qid)];
  };

  // Tính điểm tổng từng Bảng A..F theo đúng quy ước 0đ..4đ của tài liệu PDF
  const tableTotals = {};
  for (const q of questions) {
    const raw = Number(getVal(q.id));
    if (!Number.isInteger(raw) || raw < 1 || raw > 5) {
      throw new Error(`Câu hỏi #${q.order_index || q.id} chưa có đáp án hợp lệ (1-5).`);
    }
    const pdfScore = raw - 1; // Mức 1->0đ, 2->1đ, 3->2đ, 4->3đ, 5->4đ
    const grp = q.question_group || 'Khác';
    tableTotals[grp] = (tableTotals[grp] || 0) + pdfScore;
  }

  const breakdown = {};

  for (const pair of DIMENSION_PAIRS) {
    const firstQuestions = questions.filter((q) => q.dimension === pair.key && q.target_pole === pair.first);
    const secondQuestions = questions.filter((q) => q.dimension === pair.key && q.target_pole === pair.second);

    let firstPoints = 0;
    for (const q of firstQuestions) {
      firstPoints += Number(getVal(q.id)) - 1; // 0..4 điểm
    }

    let secondPoints = 0;
    for (const q of secondQuestions) {
      secondPoints += Number(getVal(q.id)) - 1; // 0..4 điểm
    }

    const firstMax = Math.max(1, firstQuestions.length * 4);
    const secondMax = Math.max(1, secondQuestions.length * 4);

    // Tỷ lệ đạt được trên từng cực (0..1)
    const firstRatio = firstPoints / firstMax;
    const secondRatio = secondPoints / secondMax;
    const sumRatio = firstRatio + secondRatio;

    let firstPct = 50;
    if (sumRatio > 0) {
      firstPct = Math.round((firstRatio / sumRatio) * 100);
    }
    const secondPct = 100 - firstPct;

    // Khi hai cực bằng nhau tuyệt đối, áp dụng quy ước chuẩn MBTI ưu tiên I, N, F, P
    let dominant = firstRatio > secondRatio ? pair.first : pair.second;
    if (Math.abs(firstRatio - secondRatio) < 1e-9) {
      dominant = pair.second;
    }

    breakdown[pair.key] = {
      dimension: pair.key,
      firstPole: pair.first,
      secondPole: pair.second,
      firstLabel: pair.firstLabel,
      secondLabel: pair.secondLabel,
      firstPoints,
      firstMax,
      secondPoints,
      secondMax,
      firstPct,
      secondPct,
      dominant
    };
  }

  breakdown.tableTotals = tableTotals;

  const mbtiCode =
    breakdown.EI.dominant +
    breakdown.SN.dominant +
    breakdown.TF.dominant +
    breakdown.JP.dominant;

  const profile = MBTI_PROFILES[mbtiCode];
  if (!profile) {
    throw new Error(`Không tìm thấy hồ sơ cho mã MBTI: ${mbtiCode}`);
  }

  return {
    mbtiCode,
    personalityName: profile.name,
    ePct: breakdown.EI.firstPct,
    iPct: breakdown.EI.secondPct,
    sPct: breakdown.SN.firstPct,
    nPct: breakdown.SN.secondPct,
    tPct: breakdown.TF.firstPct,
    fPct: breakdown.TF.secondPct,
    jPct: breakdown.JP.firstPct,
    pPct: breakdown.JP.secondPct,
    breakdown,
    profile
  };
}

module.exports = {
  DIMENSION_PAIRS,
  calculateMBTI
};
