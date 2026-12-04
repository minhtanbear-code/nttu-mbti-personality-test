// Công cụ Chấm điểm & Xếp hạng Ngành học Chuẩn Thị trường (Hybrid MBTI + Holland RIASEC O*NET)
// Kết hợp 6 nhóm tố chất nghề nghiệp (Bảng A–F) và 4 cặp xu hướng MBTI để tính Match Score (0–100 điểm)

const RIASEC_META = [
  {
    code: 'R',
    table: 'Bảng A',
    name: 'Kiểu người R (Realistic – Người thực tế)',
    short: 'Thực tế (R)',
    traitSummary: 'Có khả năng về kỹ thuật, công nghệ, hệ thống; ưa thích làm việc với đồ vật, máy móc, động thực vật; thích các công việc ngoài trời.',
    maxScore: 36,
    color: '#0E5A8A'
  },
  {
    code: 'I',
    table: 'Bảng B',
    name: 'Kiểu người I (Investigative – Người nghiên cứu)',
    short: 'Nghiên cứu (I)',
    traitSummary: 'Có khả năng về quan sát, khám phá, phân tích đánh giá và giải quyết các vấn đề phức tạp một cách mạch lạc, chặt chẽ.',
    maxScore: 36,
    color: '#00529C'
  },
  {
    code: 'A',
    table: 'Bảng C',
    name: 'Kiểu người A (Artistic – Nghệ sỹ)',
    short: 'Sáng tạo (A)',
    traitSummary: 'Có khả năng về nghệ thuật, trực giác và trí tưởng tượng cao; thích làm việc trong môi trường ngẫu hứng, tự do, không khuôn mẫu.',
    maxScore: 36,
    color: '#ED1C24'
  },
  {
    code: 'S',
    table: 'Bảng D',
    name: 'Kiểu người S (Social – Xã hội)',
    short: 'Xã hội (S)',
    traitSummary: 'Có khả năng về ngôn ngữ, giảng giải; thích cung cấp thông tin, chăm sóc, giúp đỡ, lắng nghe, hòa giải hoặc huấn luyện người khác.',
    maxScore: 36,
    color: '#0D6E6E'
  },
  {
    code: 'E',
    table: 'Bảng E',
    name: 'Kiểu người E (Enterprise – Thiên phú lãnh đạo)',
    short: 'Lãnh đạo (E)',
    traitSummary: 'Có khả năng về kinh doanh, mạnh bạo, dám nghĩ dám làm; có thể gây ảnh hưởng, thuyết phục người khác và có khả năng quản lý.',
    maxScore: 36,
    color: '#D97706'
  },
  {
    code: 'C',
    table: 'Bảng F',
    name: 'Kiểu người C (Conventional – Mẫu người công chức)',
    short: 'Công chức (C)',
    traitSummary: 'Có khả năng về số học, thích công việc chi tiết, cẩn thận; thích làm việc với số liệu, theo chỉ dẫn, quy trình hoặc công việc văn phòng.',
    maxScore: 36,
    color: '#475569'
  }
];

// Vector chuẩn O*NET / Holland RIASEC & trọng số MBTI cho 8 ngành đào tạo tại NTTU
const MAJOR_BENCHMARKS = [
  {
    name: 'Quản trị kinh doanh',
    hollandCode: 'ECS',
    riasec: { R: 0.25, I: 0.55, A: 0.40, S: 0.68, E: 0.96, C: 0.78 },
    mbtiWeights: { E: 0.70, I: 0.30, S: 0.55, N: 0.45, T: 0.68, F: 0.32, J: 0.72, P: 0.28 },
    coreTraits: ['E', 'C'],
    highlight: 'Phù hợp với người có tư duy tổ chức, bản lĩnh quyết đoán và năng lực điều phối đội nhóm.'
  },
  {
    name: 'Marketing',
    hollandCode: 'AES',
    riasec: { R: 0.15, I: 0.52, A: 0.94, S: 0.76, E: 0.88, C: 0.38 },
    mbtiWeights: { E: 0.75, I: 0.25, S: 0.32, N: 0.68, T: 0.35, F: 0.65, J: 0.38, P: 0.62 },
    coreTraits: ['A', 'E'],
    highlight: 'Phát huy mạnh sức sáng tạo nội dung, sự nhạy bén tâm lý khách hàng và năng lượng truyền thông.'
  },
  {
    name: 'Thương mại điện tử',
    hollandCode: 'EIC',
    riasec: { R: 0.30, I: 0.78, A: 0.72, S: 0.52, E: 0.86, C: 0.68 },
    mbtiWeights: { E: 0.60, I: 0.40, S: 0.35, N: 0.65, T: 0.58, F: 0.42, J: 0.45, P: 0.55 },
    coreTraits: ['E', 'I'],
    highlight: 'Kết hợp hài hòa giữa tư duy kinh doanh số, phân tích hành vi trực tuyến và sự linh hoạt công nghệ.'
  },
  {
    name: 'Kinh doanh quốc tế',
    hollandCode: 'ESC',
    riasec: { R: 0.22, I: 0.58, A: 0.48, S: 0.74, E: 0.94, C: 0.70 },
    mbtiWeights: { E: 0.72, I: 0.28, S: 0.45, N: 0.55, T: 0.58, F: 0.42, J: 0.60, P: 0.40 },
    coreTraits: ['E', 'S'],
    highlight: 'Tối ưu cho người tự tin giao tiếp đa văn hóa, nhạy bén đàm phán và thích mở rộng thị trường.'
  },
  {
    name: 'Logistics và Quản lý chuỗi cung ứng',
    hollandCode: 'CRE',
    riasec: { R: 0.72, I: 0.66, A: 0.18, S: 0.45, E: 0.74, C: 0.96 },
    mbtiWeights: { E: 0.45, I: 0.55, S: 0.72, N: 0.28, T: 0.75, F: 0.25, J: 0.80, P: 0.20 },
    coreTraits: ['C', 'R'],
    highlight: 'Đòi hỏi tính cẩn thận, tư duy quy trình chặt chẽ, khả năng tối ưu số liệu và điều phối thực tế.'
  },
  {
    name: 'Nguồn nhân lực',
    hollandCode: 'SEC',
    riasec: { R: 0.18, I: 0.48, A: 0.45, S: 0.96, E: 0.78, C: 0.72 },
    mbtiWeights: { E: 0.62, I: 0.38, S: 0.45, N: 0.55, T: 0.28, F: 0.72, J: 0.68, P: 0.32 },
    coreTraits: ['S', 'E'],
    highlight: 'Phù hợp với người biết lắng nghe, thấu cảm con người, giỏi kết nối và tổ chức chính sách đội ngũ.'
  },
  {
    name: 'Kinh tế số',
    hollandCode: 'ICE',
    riasec: { R: 0.32, I: 0.96, A: 0.46, S: 0.42, E: 0.74, C: 0.82 },
    mbtiWeights: { E: 0.40, I: 0.60, S: 0.35, N: 0.65, T: 0.78, F: 0.22, J: 0.62, P: 0.38 },
    coreTraits: ['I', 'C'],
    highlight: 'Lý tưởng cho người yêu thích phân tích dữ liệu, suy nghĩ mạch lạc và nắm bắt mô hình công nghệ mới.'
  },
  {
    name: 'Kinh doanh thương mại',
    hollandCode: 'ECS',
    riasec: { R: 0.42, I: 0.45, A: 0.38, S: 0.72, E: 0.95, C: 0.76 },
    mbtiWeights: { E: 0.74, I: 0.26, S: 0.68, N: 0.32, T: 0.62, F: 0.38, J: 0.58, P: 0.42 },
    coreTraits: ['E', 'C'],
    highlight: 'Phù hợp với người năng động, thực tế, giỏi bán hàng – thương lượng và quản lý hoạt động giao thương.'
  }
];

function cosineSimilarity(vecA, vecB, keys) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const k of keys) {
    const a = vecA[k] || 0;
    const b = vecB[k] || 0;
    dot += a * b;
    normA += a * a;
    normB += b * b;
  }
  if (normA === 0 || normB === 0) return 0.5;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function getFitLevel(score) {
  if (score >= 85) return { label: 'Rất phù hợp', tier: 'excellent' };
  if (score >= 75) return { label: 'Phù hợp cao', tier: 'high' };
  if (score >= 65) return { label: 'Tiềm năng phát triển', tier: 'moderate' };
  return { label: 'Có thể cân nhắc', tier: 'explore' };
}

/**
 * Tính hồ sơ 6 nhóm Holland RIASEC và Bảng Xếp Hạng 8 ngành kèm Điểm tương thích (0–100)
 */
function evaluateCareerMatch(percentages, breakdown = {}) {
  const tableTotals = (breakdown && breakdown.tableTotals) || null;
  const pct = percentages || { E: 50, I: 50, S: 50, N: 50, T: 50, F: 50, J: 50, P: 50 };

  // 1. Lấy điểm 6 nhóm RIASEC (ưu tiên điểm thực tế từ Bảng A..F; fallback nội suy từ MBTI nếu là phiên cũ)
  const fallbackRatios = {
    R: (pct.S * 0.6 + pct.T * 0.4) / 100,
    I: (pct.N * 0.5 + pct.T * 0.5) / 100,
    A: (pct.N * 0.6 + pct.F * 0.4) / 100,
    S: (pct.E * 0.4 + pct.F * 0.6) / 100,
    E: (pct.E * 0.65 + pct.T * 0.35) / 100,
    C: (pct.S * 0.45 + pct.J * 0.55) / 100
  };

  const riasecProfile = RIASEC_META.map((m) => {
    const hasRealTable = tableTotals && typeof tableTotals[m.table] === 'number';
    const rawScore = hasRealTable
      ? Math.max(0, Math.min(m.maxScore, tableTotals[m.table]))
      : Math.round(fallbackRatios[m.code] * m.maxScore);
    const ratio = rawScore / m.maxScore;
    return {
      code: m.code,
      table: m.table,
      name: m.name,
      short: m.short,
      traitSummary: m.traitSummary,
      color: m.color,
      score: rawScore,
      maxScore: m.maxScore,
      percent: Math.round(ratio * 100),
      ratio
    };
  });

  // Gắn thứ hạng (#1 -> #6) và đánh dấu bảng có điểm số cao nhất (John Holland chỉ dùng 1 chữ cái cao nhất)
  const sortedRiasec = [...riasecProfile].sort((a, b) => b.score - a.score);
  const rankByCode = new Map(sortedRiasec.map((item, idx) => [item.code, idx + 1]));
  const winningGroup = sortedRiasec[0];

  riasecProfile.forEach((item) => {
    item.rank = rankByCode.get(item.code) || 6;
    item.isWinner = item.code === winningGroup.code;
  });

  const userRiasecVec = {};
  for (const item of riasecProfile) {
    // Tránh vector toàn 0
    userRiasecVec[item.code] = Math.max(0.08, item.ratio);
  }

  // Mã chữ cái duy nhất từ bảng có điểm số cao nhất (VD: R, I, A, S, E hoặc C)
  const hollandTopCode = winningGroup.code;
  const topTraitLabels = sortedRiasec.slice(0, 2).map((x) => x.short);

  const mbtiVec = {
    E: (pct.E || 50) / 100,
    I: (pct.I || 50) / 100,
    S: (pct.S || 50) / 100,
    N: (pct.N || 50) / 100,
    T: (pct.T || 50) / 100,
    F: (pct.F || 50) / 100,
    J: (pct.J || 50) / 100,
    P: (pct.P || 50) / 100
  };

  const riasecKeys = ['R', 'I', 'A', 'S', 'E', 'C'];
  const mbtiKeys = ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'];

  // 2. Chấm điểm từng ngành trong 8 ngành của NTTU
  const scoredMajors = MAJOR_BENCHMARKS.map((bm) => {
    const riasecSim = cosineSimilarity(userRiasecVec, bm.riasec, riasecKeys); // 0..1
    const mbtiSim = cosineSimilarity(mbtiVec, bm.mbtiWeights, mbtiKeys);     // 0..1

    // Mức độ đạt chuẩn trên 2 tố chất lõi của ngành (càng gần ngưỡng chuẩn càng cao)
    const coreAvg =
      (Math.min(1, userRiasecVec[bm.coreTraits[0]] / bm.riasec[bm.coreTraits[0]]) +
        Math.min(1, userRiasecVec[bm.coreTraits[1]] / bm.riasec[bm.coreTraits[1]])) /
      2;

    // Thuần 100% John Holland (O*NET): 70% Tương đồng 6 nhóm RIASEC + 30% Mức đạt chuẩn 2 tố chất lõi
    const rawComposite = riasecSim * 0.70 + coreAvg * 0.30;
    const matchScore = Math.max(40, Math.min(98, Math.round(rawComposite * 100)));
    const fit = getFitLevel(matchScore);

    return {
      name: bm.name,
      hollandCode: bm.hollandCode,
      matchScore,
      riasecMatchPct: Math.round(riasecSim * 100),
      coreScorePct: Math.round(coreAvg * 100),
      mbtiMatchPct: Math.round(mbtiSim * 100),
      fitLabel: fit.label,
      fitTier: fit.tier,
      highlight: bm.highlight,
      coreTraits: bm.coreTraits
    };
  });

  scoredMajors.sort((a, b) => b.matchScore - a.matchScore);
  const careerRanking = scoredMajors.map((item, idx) => ({
    rank: idx + 1,
    ...item
  }));

  return {
    hollandTopCode,
    winningTable: {
      code: winningGroup.code,
      table: winningGroup.table,
      name: winningGroup.name,
      score: winningGroup.score,
      maxScore: winningGroup.maxScore
    },
    topTraitLabels,
    riasecProfile,
    careerRanking
  };
}

module.exports = {
  RIASEC_META,
  MAJOR_BENCHMARKS,
  evaluateCareerMatch
};
