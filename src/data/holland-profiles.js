// Hồ sơ 6 Kiểu người John Holland (R, I, A, S, E, C) chuẩn theo tài liệu PDF
// "PHÂN TÍCH KẾT QUẢ HƯỚNG NGHIỆP JOHN HOLLAND" — mỗi người xác định 1 chữ cái từ bảng có tổng điểm cao nhất.

const HOLLAND_PROFILES = {
  R: {
    code: 'R',
    table: 'Bảng A',
    name: 'Kiểu người R (Realistic – Người thực tế)',
    englishName: 'Realistic – Người thực tế',
    accent: '#0E5A8A',
    iconSymbol: 'gear',
    tagline: 'Tổng điểm số của Bảng A là cao nhất so với các bảng khác.',
    overview:
      'Người thuộc nhóm sở thích nghề nghiệp này thường có khả năng về kỹ thuật, công nghệ, hệ thống; ưa thích làm việc với đồ vật, máy móc, động thực vật; thích làm các công việc ngoài trời và thấy ngay kết quả thực tế.',
    strengths: [
      'Tính tự lập cao, suy nghĩ thực tế và thích nghi nhanh với môi trường mới.',
      'Có khả năng về kỹ thuật, công nghệ, vận hành hệ thống và điều khiển máy móc thiết bị.',
      'Khéo léo trong các công việc thực hành cụ thể, tạo ra sản phẩm rõ ràng.',
      'Ưa thích hoạt động ngoài trời, năng động và đáng tin cậy khi triển khai công việc.'
    ],
    improvements: [
      'Đôi khi ít hứng thú với các công việc bàn giấy lặp lại hoặc lý thuyết trừu tượng.',
      'Cần rèn luyện thêm kỹ năng giao tiếp, thuyết trình và trình bày ý tưởng trước đám đông.',
      'Chú ý kết hợp giữa hành động thực tế với việc lập kế hoạch dài hạn.'
    ],
    communicationStyle:
      'Thẳng thắn, ngắn gọn, đi trực tiếp vào công việc cụ thể và kết quả thực tế.',
    learningStyle:
      'Học hiệu quả nhất qua thực hành trực tiếp, mô phỏng kỹ thuật, kiến tập hiện trường và vận hành quy trình thực tế.',
    workStyle:
      'Độc lập, thực tế, phát huy tối đa trong môi trường kỹ thuật, công nghệ, vận hành hệ thống, chuỗi cung ứng và công việc ngoài trời.',
    fields: [
      'Kiến trúc, Xây dựng & An toàn lao động',
      'Kỹ thuật cơ khí, Điện – Điện tử & Tự động hóa',
      'Quản lý công nghiệp, Vận hành Logistics & Chuỗi cung ứng',
      'Nông – Lâm – Thủy sản, Địa chất & Tài nguyên'
    ]
  },

  I: {
    code: 'I',
    table: 'Bảng B',
    name: 'Kiểu người I (Investigative – Người nghiên cứu)',
    englishName: 'Investigative – Người nghiên cứu',
    accent: '#00529C',
    iconSymbol: 'atom',
    tagline: 'Tổng điểm số của Bảng B là cao nhất so với các bảng khác.',
    overview:
      'Bạn có khả năng nổi trội về quan sát, khám phá, phân tích đánh giá và giải quyết các vấn đề. Bạn thích suy nghĩ mạch lạc, chặt chẽ, tìm tòi điều mới và thực hiện các công việc đòi hỏi chiều sâu tư duy.',
    strengths: [
      'Khả năng quan sát tinh tế, khám phá và phân tích vấn đề logic, chặt chẽ.',
      'Giỏi tổng hợp, khái quát, suy đoán và đánh giá dữ liệu khách quan.',
      'Tự tổ chức tốt công việc nghiên cứu và giải quyết được những bài toán phức tạp.',
      'Ham học hỏi, luôn tìm hiểu và cập nhật kiến thức chuyên sâu.'
    ],
    improvements: [
      'Dễ dành nhiều thời gian phân tích mà đôi khi chậm triển khai hành động.',
      'Cần tăng cường kỹ năng làm việc nhóm và diễn đạt vấn đề phức tạp thật dễ hiểu.',
      'Chú ý cân bằng giữa nghiên cứu chuyên sâu và yếu tố giao tiếp cảm xúc.'
    ],
    communicationStyle:
      'Mạch lạc, chuẩn xác, dựa trên lập luận logic, số liệu và bằng chứng khoa học.',
    learningStyle:
      'Học nhanh qua tìm tòi, thí nghiệm, nghiên cứu tài liệu chuyên sâu, phân tích dữ liệu và giải quyết các tình huống mở.',
    workStyle:
      'Độc lập, khoa học, phát huy mạnh mẽ trong các lĩnh vực nghiên cứu, khoa học công nghệ, phân tích dữ liệu và kinh tế số.',
    fields: [
      'Khoa học tự nhiên (Toán, Lý, Hóa, Sinh, Thống kê...)',
      'Khoa học công nghệ (CNTT, Kinh tế số, Môi trường, Xây dựng...)',
      'Y – Dược & Nghiên cứu chuyên sâu',
      'Khoa học xã hội (Tâm lý học, Nhân học...) & Nông lâm'
    ]
  },

  A: {
    code: 'A',
    table: 'Bảng C',
    name: 'Kiểu người A (Artistic – Nghệ sỹ)',
    englishName: 'Artistic – Nghệ sỹ',
    accent: '#ED1C24',
    iconSymbol: 'palette',
    tagline: 'Tổng điểm số của Bảng C là cao nhất so với các bảng khác.',
    overview:
      'Bạn có khả năng về nghệ thuật, trực giác nhạy bén và trí tưởng tượng phong phú. Bạn thích làm việc trong các môi trường mang tính ngẫu hứng, tự do sáng tạo, không gò bó khuôn mẫu và thoải mái thể hiện ý tưởng cá nhân.',
    strengths: [
      'Óc tưởng tượng phong phú, trực giác sáng tạo và cảm quan thẩm mỹ tốt.',
      'Có khả năng viết lách, trình bày ý tưởng, thuyết trình hoặc diễn xuất cuốn hút.',
      'Yêu thích cái mới, sẵn sàng thử nghiệm cách làm khác biệt, sáng tạo.',
      'Thoải mái bộc lộ cảm xúc, cá tính riêng và truyền cảm hứng cho xung quanh.'
    ],
    improvements: [
      'Dễ cảm thấy gò bó trong môi trường có quá nhiều quy định, quy tắc cứng nhắc.',
      'Đôi khi cảm xúc chi phối tiến độ công việc hoặc thiếu kiên nhẫn với số liệu khô khan.',
      'Cần rèn thêm kỹ năng sắp xếp thời gian và hoàn thiện chi tiết dự án.'
    ],
    communicationStyle:
      'Giàu cảm xúc, sinh động, nhiều hình ảnh sáng tạo và mang đậm dấu ấn cá nhân.',
    learningStyle:
      'Học tốt nhất qua dự án sáng tạo, truyền thông, nghệ thuật, thiết kế, viết nội dung và môi trường cởi mở.',
    workStyle:
      'Tự do, linh hoạt, phát huy rực rỡ ở các ngành nghề sáng tạo nội dung, Marketing, báo chí, truyền thông và nghệ thuật.',
    fields: [
      'Báo chí, Truyền thông & Marketing sáng tạo',
      'Văn chương, Biên tập nội dung & Dẫn chương trình',
      'Mỹ thuật, Thiết kế thời trang, Kiến trúc & Hội họa',
      'Điện ảnh, Sân khấu, Âm nhạc & Giảng dạy ngoại ngữ/văn hóa'
    ]
  },

  S: {
    code: 'S',
    table: 'Bảng D',
    name: 'Kiểu người S (Social – Xã hội)',
    englishName: 'Social – Xã hội',
    accent: '#0D6E6E',
    iconSymbol: 'hands',
    tagline: 'Tổng điểm số của Bảng D là cao nhất so với các bảng khác.',
    overview:
      'Bạn có khả năng nổi bật về ngôn ngữ, giảng giải và kết nối con người. Bạn thích làm những công việc như chia sẻ thông tin, chăm sóc, giúp đỡ, lắng nghe, hòa giải mâu thuẫn hoặc huấn luyện người khác để đóng góp cho cộng đồng.',
    strengths: [
      'Thân thiện, lịch sự, tử tế, biết lắng nghe và sẵn lòng giúp đỡ mọi người.',
      'Khả năng ngôn ngữ, giảng giải, tư vấn và huấn luyện người khác rất tốt.',
      'Giỏi hòa giải mâu thuẫn, gắn kết tập thể hướng tới mục tiêu chung.',
      'Giàu tinh thần trách nhiệm cộng đồng và mong muốn tạo giá trị tích cực cho xã hội.'
    ],
    improvements: [
      'Đôi khi cả nể hoặc ngại từ chối khi người khác nhờ vả dẫn đến quá tải.',
      'Có thể gặp khó khăn khi phải đưa ra quyết định cứng rắn mang tính cạnh tranh.',
      'Cần kết hợp thêm tư duy phân tích số liệu khách quan trong công việc.'
    ],
    communicationStyle:
      'Ân cần, cởi mở, chân thành, biết lắng nghe và tạo sự tin cậy cho người đối diện.',
    learningStyle:
      'Học xuất sắc qua thảo luận nhóm, tương tác với con người, hoạt động cộng đồng và thực hành tư vấn – đào tạo.',
    workStyle:
      'Hợp tác, nhân văn, phát huy tối đa trong lĩnh vực tuyển dụng – phát triển nhân sự, giáo dục, tư vấn hướng nghiệp và chăm sóc sức khỏe.',
    fields: [
      'Tuyển dụng & Quản trị Nguồn nhân lực',
      'Sư phạm, Giảng viên & Tư vấn – Hướng nghiệp',
      'Công tác xã hội, Sức khỏe cộng đồng & Chăm sóc y tế',
      'Xã hội học, Dịch vụ công & Huấn luyện đào tạo'
    ]
  },

  E: {
    code: 'E',
    table: 'Bảng E',
    name: 'Kiểu người E (Enterprise – Thiên phú lãnh đạo)',
    englishName: 'Enterprise – Thiên phú lãnh đạo',
    accent: '#D97706',
    iconSymbol: 'crown',
    tagline: 'Tổng điểm số của Bảng E là cao nhất so với các bảng khác.',
    overview:
      'Bạn có khả năng về kinh doanh, tinh thần mạnh bạo, dám nghĩ dám làm và tố chất lãnh đạo tự nhiên. Bạn năng động, quyết đoán, có khả năng diễn đạt thuyết phục, gây ảnh hưởng đến người khác và biết đặt mục tiêu rõ ràng trong cuộc sống.',
    strengths: [
      'Khả năng kinh doanh, quản lý, đánh giá và tổ chức thực hiện mục tiêu xuất sắc.',
      'Quyết đoán, năng động, dám nghĩ dám làm và thích tinh thần cạnh tranh tích cực.',
      'Diễn đạt, tranh luận và thuyết phục người khác đầy bản lĩnh.',
      'Có sức ảnh hưởng tự nhiên, truyền động lực và dẫn dắt tập thể.'
    ],
    improvements: [
      'Đôi lúc hơi nóng vội hoặc tạo áp lực cao lên các thành viên trong nhóm.',
      'Cần lắng nghe sâu hơn ý kiến phản biện chi tiết và cảm xúc của đồng đội.',
      'Tránh ra quyết định quá nhanh khi chưa kiểm tra đầy đủ số liệu nền tảng.'
    ],
    communicationStyle:
      'Tự tin, mạnh mẽ, mạch lạc và có sức thuyết phục cao trên bàn đàm phán.',
    learningStyle:
      'Học nhanh nhất qua dự án kinh doanh thực tế, mô phỏng đàm phán thương mại, cuộc thi khởi nghiệp và vai trò nhóm trưởng.',
    workStyle:
      'Chủ động, định hướng kết quả và tăng trưởng, tỏa sáng trong Quản trị kinh doanh, Thương mại, Marketing và Kinh doanh quốc tế.',
    fields: [
      'Quản trị kinh doanh, Quản trị nhân sự & Quản lý khách sạn',
      'Thương mại, Kinh doanh quốc tế & Marketing',
      'Kế toán – Tài chính, Luật sư & Dịch vụ khách hàng',
      'Báo chí (Phóng viên, Biên tập viên) & Quản trị hệ thống công nghiệp'
    ]
  },

  C: {
    code: 'C',
    table: 'Bảng F',
    name: 'Kiểu người C (Conventional – Mẫu người công chức)',
    englishName: 'Conventional – Mẫu người công chức',
    accent: '#475569',
    iconSymbol: 'shield',
    tagline: 'Tổng điểm số của Bảng F là cao nhất so với các bảng khác.',
    overview:
      'Bạn có khả năng về số học, thích thực hiện những công việc chi tiết, cẩn thận và chu đáo. Bạn làm việc hiệu quả với các con số, sổ sách, lưu trữ phân loại thông tin, lập kế hoạch thu chi, sắp xếp thời khóa biểu và tuân thủ quy trình chuẩn mực.',
    strengths: [
      'Đầu óc sắp xếp, tổ chức lịch làm việc và lưu trữ thông tin rất khoa học.',
      'Tính cẩn thận cao, chu đáo, chính xác và cực kỳ đáng tin cậy.',
      'Làm việc tốt với số liệu, sổ sách, dự kiến thu chi và quy trình hướng dẫn.',
      'Luôn đặt ra mục tiêu, kế hoạch rõ ràng và hoàn thành đúng cam kết.'
    ],
    improvements: [
      'Đôi khi lúng túng nếu quy trình hoặc lịch trình thay đổi đột ngột.',
      'Có thể thận trọng quá mức trước các ý tưởng mới chưa có tiền lệ.',
      'Cần rèn luyện thêm sự linh hoạt ứng biến và chủ động giao tiếp mở rộng.'
    ],
    communicationStyle:
      'Rõ ràng, lịch sự, chính xác, bám sát số liệu và quy trình cụ thể.',
    learningStyle:
      'Học hiệu quả với tài liệu có cấu trúc rõ ràng, bài tập số liệu, quy trình nghiệp vụ chuẩn hóa và lịch ôn tập đều đặn.',
    workStyle:
      'Ngăn nắp, kỷ luật, phát huy tối đa trong Quản lý chuỗi cung ứng, Hành chính, Thống kê, Kế toán – Kiểm toán và Kinh tế số.',
    fields: [
      'Hành chính, Văn phòng & Thống kê',
      'Kế toán, Kiểm toán, Dự toán thu chi & Thanh tra ngành',
      'Logistics, Quản lý kho vận & Quy trình chuỗi cung ứng',
      'Quản trị dữ liệu Kinh tế số & Lưu trữ thông tin'
    ]
  }
};

module.exports = {
  HOLLAND_PROFILES
};
