// Bộ 54 câu hỏi nguyên bản từ tài liệu PDF "Trắc nghiệm Tính cách - Nghề nghiệp" (Bảng A -> Bảng F)
// Giữ đúng thứ tự STT 1 -> 54 và ánh xạ chuẩn hóa sang 4 cặp xu hướng MBTI (E/I, S/N, T/F, J/P)

const MBTI_QUESTIONS = [
  // ==================== BẢNG A (STT 1 – 9) ====================
  {
    order_index: 1,
    question_group: 'Bảng A',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi có tính tự lập'
  },
  {
    order_index: 2,
    question_group: 'Bảng A',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi suy nghĩ thực tế'
  },
  {
    order_index: 3,
    question_group: 'Bảng A',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi là người thích nghi với môi trường mới'
  },
  {
    order_index: 4,
    question_group: 'Bảng A',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi có thể vận hành, điều khiển các máy móc thiết bị'
  },
  {
    order_index: 5,
    question_group: 'Bảng A',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi làm các công việc thủ công như gấp giấy, đan, móc'
  },
  {
    order_index: 6,
    question_group: 'Bảng A',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi thích tiếp xúc với thiên nhiên, động vật, cây cỏ'
  },
  {
    order_index: 7,
    question_group: 'Bảng A',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi thích những công việc sử dụng tay chân hơn là trí óc'
  },
  {
    order_index: 8,
    question_group: 'Bảng A',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi thích những công việc thấy ngay kết quả'
  },
  {
    order_index: 9,
    question_group: 'Bảng A',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi thích làm việc ngoài trời hơn là trong phòng học, văn phòng'
  },

  // ==================== BẢNG B (STT 10 – 18) ====================
  {
    order_index: 10,
    question_group: 'Bảng B',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi có tìm hiểu khám phá nhiều vấn đề mới'
  },
  {
    order_index: 11,
    question_group: 'Bảng B',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi có khả năng phân tích vấn đề'
  },
  {
    order_index: 12,
    question_group: 'Bảng B',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi biết suy nghĩ một cách mạch lạc, chặt chẽ'
  },
  {
    order_index: 13,
    question_group: 'Bảng B',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi thích thực hiện các thí nghiệm hay nghiên cứu'
  },
  {
    order_index: 14,
    question_group: 'Bảng B',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi có khả năng tổng hợp, khái quát, suy đoán những vấn đề'
  },
  {
    order_index: 15,
    question_group: 'Bảng B',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi thích những hoạt động điều tra, phân loại, kiểm tra, đánh giá'
  },
  {
    order_index: 16,
    question_group: 'Bảng B',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi tự tổ chức công việc mình phải làm'
  },
  {
    order_index: 17,
    question_group: 'Bảng B',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi thích suy nghĩ về những vấn đề phức tạp, làm những công việc phức tạp'
  },
  {
    order_index: 18,
    question_group: 'Bảng B',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi có khả năng giải quyết các vấn đề'
  },

  // ==================== BẢNG C (STT 19 – 27) ====================
  {
    order_index: 19,
    question_group: 'Bảng C',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi là người dễ xúc động'
  },
  {
    order_index: 20,
    question_group: 'Bảng C',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi có óc tưởng tượng phong phú'
  },
  {
    order_index: 21,
    question_group: 'Bảng C',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi thích sự tự do, không theo những quy định, quy tắc'
  },
  {
    order_index: 22,
    question_group: 'Bảng C',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi có khả năng thuyết trình, diễn xuất'
  },
  {
    order_index: 23,
    question_group: 'Bảng C',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi có thể chụp hình hoặc vẽ tranh, trang trí, điêu khắc'
  },
  {
    order_index: 24,
    question_group: 'Bảng C',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi có năng khiếu âm nhạc'
  },
  {
    order_index: 25,
    question_group: 'Bảng C',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi có khả năng viết, trình bày những ý tưởng của mình'
  },
  {
    order_index: 26,
    question_group: 'Bảng C',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi thích làm những công việc mới, những công việc đòi hỏi sự sáng tạo'
  },
  {
    order_index: 27,
    question_group: 'Bảng C',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi thoải mái bộc lộ những ý thích'
  },

  // ==================== BẢNG D (STT 28 – 36) ====================
  {
    order_index: 28,
    question_group: 'Bảng D',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi là người thân thiện, hay giúp đỡ người khác'
  },
  {
    order_index: 29,
    question_group: 'Bảng D',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi thích gặp gỡ, làm việc với con người'
  },
  {
    order_index: 30,
    question_group: 'Bảng D',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi là người lịch sự, tử tế'
  },
  {
    order_index: 31,
    question_group: 'Bảng D',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi thích khuyên bảo, huấn luyện hay giảng giải cho người khác'
  },
  {
    order_index: 32,
    question_group: 'Bảng D',
    dimension: 'EI',
    target_pole: 'I',
    content: 'Tôi là người biết lắng nghe'
  },
  {
    order_index: 33,
    question_group: 'Bảng D',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi thích các hoạt động chăm sóc sức khỏe của bản thân và người khác'
  },
  {
    order_index: 34,
    question_group: 'Bảng D',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi thích các hoạt động vì mục tiêu chung của cộng đồng, xã hội'
  },
  {
    order_index: 35,
    question_group: 'Bảng D',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi mong muốn mình có thể đóng góp để xã hội tốt đẹp hơn'
  },
  {
    order_index: 36,
    question_group: 'Bảng D',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi có khả năng hoà giải, giải quyết những sự việc mâu thuẫn'
  },

  // ==================== BẢNG E (STT 37 – 45) ====================
  {
    order_index: 37,
    question_group: 'Bảng E',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi là người có tính phiêu lưu, mạo hiểm'
  },
  {
    order_index: 38,
    question_group: 'Bảng E',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi có tính quyết đoán'
  },
  {
    order_index: 39,
    question_group: 'Bảng E',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi là người năng động'
  },
  {
    order_index: 40,
    question_group: 'Bảng E',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi có khả năng diễn đạt, tranh luận, và thuyết phục người khác'
  },
  {
    order_index: 41,
    question_group: 'Bảng E',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi thích các việc quản lý, đánh giá'
  },
  {
    order_index: 42,
    question_group: 'Bảng E',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi thường đặt ra các mục tiêu, kế hoạch trong cuộc sống'
  },
  {
    order_index: 43,
    question_group: 'Bảng E',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi thích gây ảnh hưởng đến người khác'
  },
  {
    order_index: 44,
    question_group: 'Bảng E',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi là người thích cạnh tranh, và muốn mình giỏi hơn người khác'
  },
  {
    order_index: 45,
    question_group: 'Bảng E',
    dimension: 'TF',
    target_pole: 'T',
    content: 'Tôi muốn người khác phải kính trọng, nể phục tôi'
  },

  // ==================== BẢNG F (STT 46 – 54) ====================
  {
    order_index: 46,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi là người có đầu óc sắp xếp, tổ chức'
  },
  {
    order_index: 47,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi có tính cẩn thận'
  },
  {
    order_index: 48,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi là người chu đáo, chính xác và đáng tin cậy'
  },
  {
    order_index: 49,
    question_group: 'Bảng F',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi thích công việc tính toán sổ sách, ghi chép số liệu'
  },
  {
    order_index: 50,
    question_group: 'Bảng F',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi thích các công việc lưu trữ, phân loại, cập nhật thông tin'
  },
  {
    order_index: 51,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi thường đặt ra những mục tiêu, kế hoạch trong cuộc sống'
  },
  {
    order_index: 52,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi thích dự kiến các khoản thu chi'
  },
  {
    order_index: 53,
    question_group: 'Bảng F',
    dimension: 'JP',
    target_pole: 'J',
    content: 'Tôi thích lập thời khóa biểu, sắp xếp lịch làm việc'
  },
  {
    order_index: 54,
    question_group: 'Bảng F',
    dimension: 'SN',
    target_pole: 'S',
    content: 'Tôi thích làm việc với các con số, làm việc theo hướng dẫn, quy trình'
  },

  // ==================== BẢNG G – CÂU HỎI BỔ SUNG (STT 55 – 60) ====================
  // Cân bằng trọn vẹn 60 câu: mỗi cặp xu hướng MBTI (EI, SN, TF, JP) có đúng 15 câu hỏi
  {
    order_index: 55,
    question_group: 'Bảng G',
    dimension: 'EI',
    target_pole: 'E',
    content: 'Tôi hào hứng khi tham gia làm việc nhóm và kết nối với những người bạn mới'
  },
  {
    order_index: 56,
    question_group: 'Bảng G',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi nhạy bén với các xu hướng công nghệ số và mô hình kinh doanh mới trong tương lai'
  },
  {
    order_index: 57,
    question_group: 'Bảng G',
    dimension: 'SN',
    target_pole: 'N',
    content: 'Tôi thường nhìn nhận bức tranh tổng thể và tiềm năng dài hạn của một dự án'
  },
  {
    order_index: 58,
    question_group: 'Bảng G',
    dimension: 'TF',
    target_pole: 'F',
    content: 'Tôi luôn đặt mình vào vị trí của người khác để thấu hiểu cảm xúc và nhu cầu của họ'
  },
  {
    order_index: 59,
    question_group: 'Bảng G',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi linh hoạt ứng biến và giữ bình tĩnh khi kế hoạch thay đổi bất ngờ'
  },
  {
    order_index: 60,
    question_group: 'Bảng G',
    dimension: 'JP',
    target_pole: 'P',
    content: 'Tôi thích trải nghiệm nhiều hướng tiếp cận mới mẻ thay vì đi theo lối mòn quen thuộc'
  }
];

module.exports = {
  MBTI_QUESTIONS
};
