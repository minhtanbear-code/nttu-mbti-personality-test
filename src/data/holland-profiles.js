// Hồ sơ chi tiết 6 Nhóm Tính cách – Nghề nghiệp chuẩn John Holland (RIASEC)
// Tương ứng 6 Bảng câu hỏi từ tài liệu PDF (Bảng A -> Bảng F)

const HOLLAND_PROFILES = {
  R: {
    code: 'R',
    table: 'Bảng A',
    name: 'Nhóm Kỹ thuật – Thực tế',
    englishName: 'Realistic (Người thực hành)',
    accent: '#0E5A8A',
    iconSymbol: 'gear',
    tagline: 'Thực tế, tự lập, thích hành động trực tiếp và tạo ra kết quả cụ thể.',
    overview:
      'Bạn thuộc nhóm người thực tế, độc lập và ưa chuộng những công việc mang tính ứng dụng rõ ràng. Bạn thích làm việc với quy trình vận hành cụ thể, máy móc, công cụ hoặc môi trường năng động bên ngoài thay vì ngồi quá lâu với lý thuyết trừu tượng.',
    strengths: [
      'Tính tự lập cao, bình tĩnh thích nghi nhanh với môi trường mới.',
      'Tư duy thực tế, giải quyết vấn đề trực tiếp và thấy ngay hiệu quả.',
      'Khéo léo trong vận hành thiết bị, điều phối kỹ thuật và công việc thực địa.',
      'Kiên trì, chịu khó và đáng tin cậy khi triển khai công việc cụ thể.'
    ],
    improvements: [
      'Đôi khi ngại các hoạt động giao tiếp xã giao hoặc thuyết trình trước đám đông.',
      'Có xu hướng tập trung vào kết quả trước mắt mà bỏ qua việc lập kế hoạch dài hạn.',
      'Cần cởi mở hơn trong việc chia sẻ ý tưởng và phối hợp cảm xúc với đồng đội.'
    ],
    communicationStyle:
      'Ngắn gọn, thẳng thắn, đi trực tiếp vào hành động và kết quả thực tế thay vì nói vòng vo lý thuyết.',
    learningStyle:
      'Học nhanh nhất qua thực hành trực tiếp, mô phỏng quy trình thực tế, kiến tập tại doanh nghiệp – kho vận và xử lý tình huống cụ thể.',
    workStyle:
      'Độc lập, thực tế, phát huy tối đa ở các vị trí vận hành hiện trường, điều phối hàng hóa, kỹ thuật công nghệ và chuỗi cung ứng.',
    fields: [
      'Vận hành Logistics & Kho vận thông minh',
      'Quản lý chuỗi cung ứng & Xuất nhập khẩu thực địa',
      'Kinh doanh thương mại & Điều phối bán lẻ',
      'Kỹ thuật vận hành nền tảng Thương mại điện tử'
    ]
  },

  I: {
    code: 'I',
    table: 'Bảng B',
    name: 'Nhóm Nghiên cứu – Phân tích',
    englishName: 'Investigative (Người tư duy)',
    accent: '#00529C',
    iconSymbol: 'atom',
    tagline: 'Tư duy logic chặt chẽ, ham khám phá và giải quyết vấn đề phức tạp.',
    overview:
      'Bạn sở hữu óc quan sát sắc bén, tư duy mạch lạc và niềm đam mê tìm hiểu bản chất của mọi vấn đề. Bạn thích phân tích dữ liệu, tổng hợp thông tin, nghiên cứu xu hướng mới và tự tổ chức phương pháp làm việc khoa học.',
    strengths: [
      'Khả năng phân tích, tổng hợp và suy luận logic cực kỳ chặt chẽ.',
      'Ham học hỏi, thích khám phá kiến thức mới và các bài toán phức tạp.',
      'Tự chủ trong việc nghiên cứu, kiểm tra, đánh giá tính chính xác của thông tin.',
      'Giải quyết vấn đề có chiều sâu và dựa trên dữ liệu thực chứng.'
    ],
    improvements: [
      'Dễ dành quá nhiều thời gian để phân tích mà chậm đưa ra quyết định hành động.',
      'Đôi khi gặp khó khăn khi phải thuyết phục người khác bằng cảm xúc.',
      'Cần chú ý hơn đến kỹ năng làm việc nhóm và trình bày ý tưởng đơn giản, dễ hiểu.'
    ],
    communicationStyle:
      'Mạch lạc, chuẩn xác, dựa trên số liệu, dẫn chứng logic và lập luận có hệ thống.',
    learningStyle:
      'Học hiệu quả qua nghiên cứu chuyên sâu, phân tích dữ liệu kinh tế – thị trường, đọc tài liệu học thuật và giải quyết tình huống phức tạp.',
    workStyle:
      'Độc lập, chuyên sâu, phát huy xuất sắc ở các vai trò phân tích kinh tế số, nghiên cứu thị trường, tối ưu dữ liệu và thương mại điện tử.',
    fields: [
      'Phân tích dữ liệu & Kinh tế số',
      'Nghiên cứu thị trường & Hành vi khách hàng',
      'Tối ưu vận hành Thương mại điện tử',
      'Hoạch định chiến lược & Chuỗi cung ứng thông minh'
    ]
  },

  A: {
    code: 'A',
    table: 'Bảng C',
    name: 'Nhóm Nghệ thuật – Sáng tạo',
    englishName: 'Artistic (Người sáng tạo)',
    accent: '#ED1C24',
    iconSymbol: 'palette',
    tagline: 'Giàu trí tưởng tượng, yêu tự do sáng tạo và nhạy cảm thẩm mỹ.',
    overview:
      'Bạn có tâm hồn phong phú, óc tưởng tượng dồi dào và khả năng biểu đạt ý tưởng độc đáo qua ngôn từ, hình ảnh hoặc thuyết trình. Bạn yêu thích sự tự do, đổi mới và luôn tìm kiếm những cách tiếp cận khác biệt thay vì khuôn mẫu cứng nhắc.',
    strengths: [
      'Tư duy sáng tạo phong phú, dễ dàng nảy ra ý tưởng mới lạ và khác biệt.',
      'Khả năng viết lách, trình bày ý tưởng, thuyết trình và biểu đạt giàu cảm xúc.',
      'Cảm quan thẩm mỹ tốt, nắm bắt nhanh xu hướng nội dung và thị hiếu mới.',
      'Thoải mái thể hiện cá tính và truyền cảm hứng sáng tạo cho tập thể.'
    ],
    improvements: [
      'Dễ mất hứng thú với các công việc hành chính, sổ sách lặp đi lặp lại.',
      'Đôi khi cảm xúc chi phối tiến độ hoặc khó làm việc trong khuôn khổ quá gò bó.',
      'Cần rèn luyện thêm kỹ năng quản lý thời gian và hoàn thiện chi tiết đến cùng.'
    ],
    communicationStyle:
      'Sinh động, giàu hình ảnh, có sức truyền cảm và dễ tạo dấu ấn cá nhân riêng biệt.',
    learningStyle:
      'Học tốt nhất qua dự án sáng tạo nội dung, thiết kế chiến dịch truyền thông, kể chuyện thương hiệu và trải nghiệm thực tế đa dạng.',
    workStyle:
      'Linh hoạt, cởi mở, phát huy rực rỡ trong môi trường Marketing sáng tạo, xây dựng thương hiệu và kinh doanh nội dung trên nền tảng số.',
    fields: [
      'Marketing sáng tạo & Xây dựng thương hiệu',
      'Truyền thông số & Social Commerce',
      'Sáng tạo trải nghiệm khách hàng E-commerce',
      'Truyền thông nội bộ & Phát triển văn hóa doanh nghiệp'
    ]
  },

  S: {
    code: 'S',
    table: 'Bảng D',
    name: 'Nhóm Xã hội – Kết nối',
    englishName: 'Social (Người giúp đỡ)',
    accent: '#0D6E6E',
    iconSymbol: 'hands',
    tagline: 'Thân thiện, biết lắng nghe, thấu cảm và hướng tới giá trị cộng đồng.',
    overview:
      'Bạn là người ấm áp, lịch sự, giỏi lắng nghe và luôn sẵn lòng hỗ trợ người khác. Bạn tìm thấy niềm vui khi được gặp gỡ, làm việc cùng con người, hòa giải mâu thuẫn và đóng góp những giá trị tích cực cho tập thể, xã hội.',
    strengths: [
      'Kỹ năng lắng nghe, đồng cảm, giao tiếp khéo léo và gắn kết con người.',
      'Thân thiện, tử tế, tạo cảm giác tin cậy và an toàn cho mọi người xung quanh.',
      'Có năng lực hướng dẫn, đào tạo, chăm sóc và hòa giải xung đột hiệu quả.',
      'Luôn hướng tới mục tiêu chung và sự phát triển bền vững của tập thể.'
    ],
    improvements: [
      'Đôi khi ngại từ chối hoặc dễ bị ảnh hưởng cảm xúc từ vấn đề của người khác.',
      'Có thể ngần ngại khi phải đưa ra quyết định cứng rắn hoặc cạnh tranh trực diện.',
      'Cần rèn thêm tư duy phân tích số liệu khách quan bên cạnh yếu tố tình cảm.'
    ],
    communicationStyle:
      'Ân cần, chân thành, cởi mở và luôn biết cách lắng nghe để tạo sự đồng thuận.',
    learningStyle:
      'Học xuất sắc qua thảo luận nhóm, tương tác trực tiếp, hoạt động cộng đồng và các môn học về con người, tâm lý, nhân sự.',
    workStyle:
      'Hợp tác hài hòa, đề cao yếu tố con người, phát huy tối đa trong lĩnh vực Quản trị nguồn nhân lực, chăm sóc khách hàng và đối ngoại.',
    fields: [
      'Quản trị Nguồn nhân lực & Phát triển nhân tài',
      'Đào tạo, Gắn kết văn hóa doanh nghiệp',
      'Chăm sóc khách hàng & Quan hệ đối tác',
      'Kinh doanh quốc tế & Giao tiếp đa văn hóa'
    ]
  },

  E: {
    code: 'E',
    table: 'Bảng E',
    name: 'Nhóm Quản lý – Kinh doanh',
    englishName: 'Enterprising (Người dẫn dắt)',
    accent: '#D97706',
    iconSymbol: 'crown',
    tagline: 'Năng động, quyết đoán, giỏi thuyết phục và có tố chất lãnh đạo.',
    overview:
      'Bạn tràn đầy năng lượng, tự tin, quyết đoán và luôn đặt ra những mục tiêu rõ ràng để chinh phục. Bạn có khả năng diễn đạt, tranh luận thuyết phục, gây ảnh hưởng tích cực đến người khác và rất nhạy bén với các cơ hội kinh doanh, quản lý.',
    strengths: [
      'Tố chất lãnh đạo tự nhiên, quyết đoán và dám chịu trách nhiệm trước thử thách.',
      'Khả năng giao tiếp, đàm phán, tranh luận và thuyết phục người khác xuất sắc.',
      'Năng động, tinh thần cạnh tranh tích cực và luôn hướng tới mục tiêu cao.',
      'Nhạy bén nhận diện cơ hội thị trường, tổ chức và đánh giá hiệu quả công việc.'
    ],
    improvements: [
      'Đôi lúc hơi nóng vội hoặc tạo áp lực cao lên những người làm việc chậm hơn.',
      'Cần kiên nhẫn lắng nghe kỹ các chi tiết kỹ thuật và cảm xúc của đồng đội.',
      'Tránh quyết định quá nhanh trước khi kiểm tra đủ dữ liệu thực tế.'
    ],
    communicationStyle:
      'Tự tin, mạch lạc, giàu sức thuyết phục và truyền động lực hành động mạnh mẽ.',
    learningStyle:
      'Học nhanh qua dự án kinh doanh thực tế, cuộc thi khởi nghiệp, mô phỏng đàm phán thương mại và vai trò nhóm trưởng.',
    workStyle:
      'Chủ động, định hướng kết quả và doanh số, tỏa sáng trong Quản trị kinh doanh, Kinh doanh quốc tế, Thương mại và Marketing.',
    fields: [
      'Quản trị kinh doanh & Khởi nghiệp',
      'Kinh doanh quốc tế & Phát triển thị trường',
      'Kinh doanh thương mại & Đàm phán B2B',
      'Chiến lược Marketing & Thương mại điện tử'
    ]
  },

  C: {
    code: 'C',
    table: 'Bảng F',
    name: 'Nhóm Nghiệp vụ – Quy trình',
    englishName: 'Conventional (Người tổ chức)',
    accent: '#475569',
    iconSymbol: 'shield',
    tagline: 'Cẩn thận, chu đáo, có đầu óc sắp xếp và chính xác với số liệu.',
    overview:
      'Bạn là người có đầu óc tổ chức khoa học, tính cẩn thận cao, chu đáo và cực kỳ đáng tin cậy. Bạn thích làm việc với các con số, lập thời khóa biểu, sắp xếp dữ liệu có hệ thống và đảm bảo mọi quy trình vận hành diễn ra chính xác, đúng hạn.',
    strengths: [
      'Khả năng sắp xếp, tổ chức lịch trình, lưu trữ và phân loại thông tin khoa học.',
      'Cẩn thận, tỉ mỉ, chính xác cao khi xử lý số liệu, sổ sách và dự kiến thu chi.',
      'Chu đáo, giữ vững cam kết và tuân thủ quy trình chất lượng nghiêm ngặt.',
      'Luôn đặt mục tiêu, kế hoạch rõ ràng cho học tập và công việc.'
    ],
    improvements: [
      'Đôi khi cảm thấy không thoải mái khi kế hoạch thay đổi đột ngột vào phút chót.',
      'Có thể thận trọng quá mức trước các phương án mới chưa có quy trình sẵn.',
      'Cần rèn luyện thêm sự linh hoạt ứng biến và chủ động giao tiếp mở rộng quan hệ.'
    ],
    communicationStyle:
      'Rõ ràng, lịch sự, chính xác, luôn bám sát số liệu và tiến độ cụ thể.',
    learningStyle:
      'Học hiệu quả với giáo trình có cấu trúc rõ ràng, bài tập số liệu, quy trình nghiệp vụ chuẩn hóa và lộ trình từng bước.',
    workStyle:
      'Ngăn nắp, kỷ luật, phát huy xuất sắc ở Logistics – Chuỗi cung ứng, Kinh tế số, Quản trị vận hành và Quản trị nhân sự C&B.',
    fields: [
      'Logistics & Quản lý chuỗi cung ứng',
      'Quản trị vận hành & Kiểm soát chất lượng',
      'Phân tích số liệu Kinh tế số',
      'Quản trị nhân sự & Chính sách tiền lương (C&B)'
    ]
  }
};

module.exports = {
  HOLLAND_PROFILES
};
