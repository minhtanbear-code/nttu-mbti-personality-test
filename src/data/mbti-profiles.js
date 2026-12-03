// Hồ sơ chi tiết 16 nhóm tính cách MBTI dành cho sinh viên Đại học Nguyễn Tất Thành (NTTU)
// Gợi ý ngành đào tạo tại NTTU được giới hạn chuẩn xác trong 8 ngành:
// 1. Quản trị kinh doanh | 2. Marketing | 3. Thương mại điện tử | 4. Kinh doanh quốc tế
// 5. Logistics và Quản lý chuỗi cung ứng | 6. Nguồn nhân lực | 7. Kinh tế số | 8. Kinh doanh thương mại

const MBTI_PROFILES = {
  INTJ: {
    code: 'INTJ',
    name: 'Nhà chiến lược',
    group: 'Nhóm Phân Tích (Analysts)',
    accent: '#00529C',
    iconSymbol: 'chess',
    tagline: 'Tư duy hệ thống, tầm nhìn xa và luôn hướng tới sự tối ưu.',
    overview: 'Bạn sở hữu tư duy độc lập, sắc bén và khả năng nhìn thấu cấu trúc dài hạn của mọi vấn đề. Sinh viên thuộc nhóm INTJ không thỏa mãn với những câu trả lời bề nổi — bạn luôn đào sâu nguyên lý cốt lõi, tự thiết kế lộ trình phát triển cá nhân và kiên định chinh phục những mục tiêu học thuật, nghề nghiệp đầy thử thách.',
    strengths: [
      'Tư duy chiến lược dài hạn, phân tích logic và hệ thống hóa vấn đề xuất sắc.',
      'Khả năng tự học, tự nghiên cứu chuyên sâu và làm chủ kiến thức phức tạp rất nhanh.',
      'Quyết đoán, độc lập, giữ vững bình tĩnh trước áp lực học tập và công việc.',
      'Luôn hướng tới cải tiến quy trình và nâng cao chất lượng đầu ra.'
    ],
    improvements: [
      'Đôi khi đặt tiêu chuẩn quá cao cho bản thân và các thành viên trong nhóm.',
      'Có xu hướng ít bộc lộ cảm xúc, dễ tạo cảm giác xa cách khi mới tiếp xúc.',
      'Thiếu kiên nhẫn với các thủ tục rườm rà hoặc những cuộc thảo luận thiếu trọng tâm.'
    ],
    communicationStyle: 'Trực diện, súc tích, tập trung vào luận điểm logic và giải pháp thực chất. Bạn đánh giá cao những cuộc đối thoại có chiều sâu chuyên môn hơn là trò chuyện xã giao.',
    learningStyle: 'Học tốt nhất thông qua việc nắm bắt khung lý thuyết tổng thể, tự nghiên cứu tài liệu chuyên khảo, mô hình hóa hệ thống và giải quyết các bài toán phức tạp.',
    workStyle: 'Độc lập, có kế hoạch rõ ràng, chú trọng hiệu suất và chất lượng chuyên môn. Bạn phát huy tối đa năng lực khi được trao quyền tự chủ thiết kế giải pháp.',
    careers: {
      fields: ['Hoạch định chiến lược & Quản trị hệ thống', 'Phân tích dữ liệu kinh doanh & Chuyển đổi số', 'Tối ưu hóa nền tảng số & Chuỗi cung ứng toàn cầu', 'Tư vấn chiến lược đầu tư & Thương mại'],
      nttuMajors: ['Kinh tế số', 'Thương mại điện tử', 'Logistics và Quản lý chuỗi cung ứng', 'Quản trị kinh doanh']
    }
  },

  INTP: {
    code: 'INTP',
    name: 'Nhà tư duy',
    group: 'Nhóm Phân Tích (Analysts)',
    accent: '#0B63B8',
    iconSymbol: 'atom',
    tagline: 'Ham học hỏi vô tận, sáng tạo học thuật và đam mê khám phá quy luật.',
    overview: 'Bạn là người say mê tri thức, thích đặt câu hỏi về cách thị trường và công nghệ vận hành cũng như tìm kiếm những mối liên hệ logic ẩn sau dữ liệu. Với trí tưởng tượng trí tuệ phong phú, bạn thường đưa ra những góc nhìn độc đáo và mô hình giải pháp thông minh.',
    strengths: [
      'Khả năng phân tích trừu tượng, phát hiện mâu thuẫn logic và xu hướng dữ liệu nhạy bén.',
      'Tư duy cởi mở, sáng tạo, không ngừng cập nhật công nghệ và mô hình kinh tế mới.',
      'Khách quan, công bằng, đánh giá vấn đề dựa trên bản chất thực chứng.',
      'Giải quyết xuất sắc các bài toán phức tạp đòi hỏi chiều sâu tư duy.'
    ],
    improvements: [
      'Dễ bị cuốn vào việc phân tích quá lâu mà trì hoãn bước triển khai thực tế.',
      'Đôi khi sao nhãng các chi tiết hành chính hoặc lịch trình thường nhật.',
      'Ngại diễn đạt những phân tích phức tạp cho người chưa cùng nền tảng chuyên môn.'
    ],
    communicationStyle: 'Điềm tĩnh, chuẩn xác về khái niệm, thích trao đổi ý tưởng và mô hình phân tích với những người cùng đam mê khám phá.',
    learningStyle: 'Học qua việc tự đặt câu hỏi "Tại sao?", phân tích dữ liệu số, mô phỏng mô hình thị trường và giải quyết tình huống mở thay vì học thuộc lòng.',
    workStyle: 'Linh hoạt, thiên về nghiên cứu – phân tích chuyên sâu, phát huy mạnh mẽ trong môi trường tôn trọng tư duy độc lập và đổi mới công nghệ số.',
    careers: {
      fields: ['Phân tích dữ liệu kinh tế & Business Intelligence', 'Nghiên cứu thị trường & Hệ sinh thái số', 'Thiết kế mô hình vận hành E-commerce', 'Tối ưu thuật toán & Mạng lưới cung ứng'],
      nttuMajors: ['Kinh tế số', 'Thương mại điện tử', 'Logistics và Quản lý chuỗi cung ứng', 'Marketing']
    }
  },

  ENTJ: {
    code: 'ENTJ',
    name: 'Nhà điều hành',
    group: 'Nhóm Phân Tích (Analysts)',
    accent: '#00529C',
    iconSymbol: 'crown',
    tagline: 'Bản lĩnh dẫn dắt, tư duy quyết đoán và biến tầm nhìn thành kết quả.',
    overview: 'Bạn mang tố chất lãnh đạo tự nhiên, tràn đầy năng lượng hành động và khả năng tổ chức nguồn lực hiệu quả. Khi đứng trước thử thách lớn, bạn nhanh chóng xác định mục tiêu, phân công nhiệm vụ hợp lý và thúc đẩy tập thể tiến về phía trước.',
    strengths: [
      'Năng lực tổ chức, điều phối đội nhóm và ra quyết định nhanh chóng, dứt khoát.',
      'Tầm nhìn chiến lược kết hợp khả năng thực thi mạnh mẽ.',
      'Tự tin thuyết trình, đàm phán và bảo vệ quan điểm trước đám đông.',
      'Biến khó khăn thành động lực bứt phá trong học tập và sự nghiệp.'
    ],
    improvements: [
      'Đôi lúc quá thẳng thắn hoặc thúc ép tiến độ khiến đồng đội cảm thấy áp lực.',
      'Cần lắng nghe kỹ hơn khía cạnh cảm xúc của các thành viên trong nhóm.',
      'Khó kiên nhẫn khi làm việc với quy trình chậm chạp, thiếu hiệu quả.'
    ],
    communicationStyle: 'Mạch lạc, thuyết phục, truyền lửa mục tiêu rõ ràng. Bạn thường đóng vai trò người định hướng trong các buổi thảo luận và thuyết trình.',
    learningStyle: 'Học hiệu quả qua tình huống thực tiễn doanh nghiệp (case study), dự án khởi nghiệp, cuộc thi kinh doanh và vai trò nhóm trưởng.',
    workStyle: 'Định hướng mục tiêu (Goal-oriented), chuyên nghiệp, quyết liệt tối ưu nguồn lực và đo lường kết quả minh bạch.',
    careers: {
      fields: ['Điều hành doanh nghiệp & Khởi nghiệp', 'Mở rộng thị trường toàn cầu & Xuất nhập khẩu', 'Quản trị thương mại & Phát triển kinh doanh', 'Quản trị chuỗi cung ứng chiến lược'],
      nttuMajors: ['Quản trị kinh doanh', 'Kinh doanh quốc tế', 'Kinh doanh thương mại', 'Logistics và Quản lý chuỗi cung ứng']
    }
  },

  ENTP: {
    code: 'ENTP',
    name: 'Người đổi mới',
    group: 'Nhóm Phân Tích (Analysts)',
    accent: '#1565C0',
    iconSymbol: 'spark',
    tagline: 'Nhạy bén cơ hội, tư duy phản biện sắc sảo và bùng nổ ý tưởng mới.',
    overview: 'Bạn thông minh, linh hoạt và luôn hứng thú với việc thách thức lối mòn cũ để tìm ra mô hình kinh doanh mới thông minh hơn. Sinh viên ENTP nổi bật với khả năng nắm bắt xu hướng số, ứng biến nhanh nhạy và tinh thần khởi nghiệp sáng tạo.',
    strengths: [
      'Sáng tạo ý tưởng nhanh, nhìn ra cơ hội thị trường mới trước người khác.',
      'Tư duy phản biện sắc bén, giao tiếp hoạt ngôn và giàu sức thuyết phục.',
      'Thích nghi cực nhanh với nền tảng số và môi trường kinh doanh biến động.',
      'Tràn đầy nhiệt huyết khi giải quyết các bài toán tăng trưởng mới.'
    ],
    improvements: [
      'Dễ hào hứng khởi đầu nhiều dự án mới nhưng nhanh chán ở khâu hoàn thiện chi tiết.',
      'Đôi khi quá say mê tranh luận phản biện khiến cuộc họp kéo dài.',
      'Cần rèn luyện tính kỷ luật với các mốc thời gian và công việc lặp lại.'
    ],
    communicationStyle: 'Sôi nổi, sắc sảo, giàu tính gợi mở. Bạn thích trao đổi đa chiều, brainstorm chiến dịch và truyền năng lượng sáng tạo cho tập thể.',
    learningStyle: 'Học nhanh qua tranh biện, dự án khởi nghiệp số, cuộc thi ý tưởng Marketing – E-commerce và trải nghiệm thực tế doanh nghiệp.',
    workStyle: 'Năng động, không ngại thử nghiệm cái mới, phát huy tối đa trong môi trường kinh tế số, thương mại điện tử và phát triển thị trường quốc tế.',
    careers: {
      fields: ['Khởi nghiệp số & Tăng trưởng E-commerce', 'Chiến lược Marketing sáng tạo & Growth Hacking', 'Phát triển mô hình kinh doanh số mới', 'Đàm phán & Giao thương quốc tế'],
      nttuMajors: ['Thương mại điện tử', 'Kinh tế số', 'Marketing', 'Kinh doanh quốc tế']
    }
  },

  INFJ: {
    code: 'INFJ',
    name: 'Người che chở',
    group: 'Nhóm Ngoại Giao (Diplomats)',
    accent: '#0D6E6E',
    iconSymbol: 'compass',
    tagline: 'Thấu cảm sâu sắc, giàu lý tưởng nhân văn và kiên định vì giá trị tốt đẹp.',
    overview: 'Bạn kết hợp hài hòa giữa trực giác tinh tế, chiều sâu nội tâm và tinh thần trách nhiệm bền bỉ. Sinh viên INFJ luôn hướng tới việc xây dựng văn hóa tổ chức nhân văn, thấu hiểu tâm lý con người và kiến tạo giá trị bền vững cho doanh nghiệp, xã hội.',
    strengths: [
      'Khả năng thấu hiểu tâm lý, động lực và tiềm năng phát triển của từng cá nhân.',
      'Tầm nhìn dài hạn gắn liền với kế hoạch hành động có trách nhiệm.',
      'Khả năng truyền đạt thông điệp thương hiệu sâu sắc, chạm tới cảm xúc.',
      'Kiên trì, tận tâm theo đuổi mục tiêu mang giá trị bền vững.'
    ],
    improvements: [
      'Dễ tự tạo áp lực cầu toàn và ôm đồm quá nhiều trách nhiệm một mình.',
      'Nhạy cảm trước xung đột gay gắt hoặc môi trường cạnh tranh thiếu lành mạnh.',
      'Đôi khi quên chăm sóc năng lượng bản thân vì ưu tiên hỗ trợ người khác.'
    ],
    communicationStyle: 'Chân thành, sâu sắc, biết lắng nghe trọn vẹn. Mọi người thường tìm đến bạn như một người cố vấn đáng tin cậy.',
    learningStyle: 'Học tốt trong không gian yên tĩnh, khi hiểu rõ ý nghĩa thực tiễn con người của môn học, kết hợp nghiên cứu chuyên sâu và dự án phát triển bền vững.',
    workStyle: 'Có tổ chức, có chiều sâu, đề cao đạo đức kinh doanh và sự phát triển bền vững của đội ngũ nhân sự.',
    careers: {
      fields: ['Đào tạo, Phát triển nhân tài & Văn hóa doanh nghiệp', 'Xây dựng thương hiệu nhân văn & CSR', 'Quản trị trải nghiệm khách hàng chuyên sâu', 'Quản trị tổ chức định hướng bền vững'],
      nttuMajors: ['Nguồn nhân lực', 'Marketing', 'Quản trị kinh doanh', 'Kinh doanh quốc tế']
    }
  },

  INFP: {
    code: 'INFP',
    name: 'Người hòa giải',
    group: 'Nhóm Ngoại Giao (Diplomats)',
    accent: '#1E7E6B',
    iconSymbol: 'feather',
    tagline: 'Giàu trí tưởng tượng, chân thành với giá trị cốt lõi và sáng tạo đầy cảm xúc.',
    overview: 'Bạn sở hữu thế giới nội tâm phong phú, sự thấu cảm tự nhiên và khả năng sáng tạo nội dung tinh tế. Khi làm việc trong môi trường tôn trọng bản sắc cá nhân, sinh viên INFP tạo ra những chiến dịch truyền thông giàu cảm xúc và sự gắn kết con người bền chặt.',
    strengths: [
      'Sự chân thành, thấu hiểu tâm lý khách hàng và tôn trọng sự khác biệt cá nhân.',
      'Khả năng sáng tạo nội dung (Content), kể chuyện thương hiệu (Storytelling) giàu cảm xúc.',
      'Tư duy cởi mở, linh hoạt và giàu trực giác thẩm mỹ.',
      'Trung thành với giá trị đạo đức và bản sắc thương hiệu.'
    ],
    improvements: [
      'Dễ bị ảnh hưởng tâm trạng khi gặp lời phê bình gay gắt.',
      'Đôi khi lý tưởng hóa mục tiêu mà gặp khó khăn ở khâu quản lý tiến độ thực dụng.',
      'Ngại đối đầu trực diện khi cần thương lượng cứng rắn.'
    ],
    communicationStyle: 'Ấm áp, tinh tế, giàu hình ảnh và sự đồng cảm. Bạn diễn đạt xuất sắc qua ngôn từ sáng tạo hoặc trò chuyện sâu sắc.',
    learningStyle: 'Phát huy tối đa khi được sáng tạo dự án truyền thông, khám phá hành vi người tiêu dùng, văn hóa quốc tế và phát triển con người.',
    workStyle: 'Linh hoạt, đề cao ý nghĩa công việc và môi trường tôn trọng sức sáng tạo cá nhân.',
    careers: {
      fields: ['Sáng tạo nội dung & Truyền thông thương hiệu', 'Chăm sóc phúc lợi & Gắn kết nhân sự (Employee Engagement)', 'Sáng tạo trải nghiệm trên nền tảng số', 'Giao lưu thương mại đa văn hóa'],
      nttuMajors: ['Marketing', 'Nguồn nhân lực', 'Thương mại điện tử', 'Kinh doanh quốc tế']
    }
  },

  ENFJ: {
    code: 'ENFJ',
    name: 'Người chỉ dẫn',
    group: 'Nhóm Ngoại Giao (Diplomats)',
    accent: '#00609C',
    iconSymbol: 'torch',
    tagline: 'Kết nối con người, truyền cảm hứng phát triển và dẫn dắt bằng sự thấu cảm.',
    overview: 'Bạn là người lãnh đạo giàu lòng nhân ái, có biệt tài nhận ra tiềm năng ở người khác và khích lệ họ tỏa sáng. Tại giảng đường đại học, sinh viên ENFJ thường là hạt nhân gắn kết tập thể, xuất sắc trong quản trị con người, truyền thông và đối ngoại.',
    strengths: [
      'Khả năng giao tiếp, thuyết trình và truyền cảm hứng cuốn hút tự nhiên.',
      'Nhạy bén nắm bắt nhu cầu của tập thể để xây dựng sự đồng thuận cao.',
      'Tinh thần trách nhiệm vững vàng, có kế hoạch rõ ràng và luôn giữ chữ tín.',
      'Giỏi cố vấn, đào tạo và phát triển năng lực đội ngũ.'
    ],
    improvements: [
      'Có xu hướng lo lắng quá mức cho vấn đề của người khác đến mức quá tải.',
      'Đôi khi ngần ngại đưa ra quyết định cứng rắn vì sợ ảnh hưởng mối quan hệ.',
      'Nhạy cảm khi nỗ lực đóng góp cho tập thể chưa được ghi nhận.'
    ],
    communicationStyle: 'Nhiệt thành, khích lệ, rõ ràng và giàu năng lượng tích cực. Bạn biết cách lắng nghe và điều phối để mọi thành viên cùng phát triển.',
    learningStyle: 'Học xuất sắc trong môi trường tương tác nhóm, thảo luận tình huống nhân sự – quản trị, thuyết trình và dẫn dắt dự án thực tế.',
    workStyle: 'Hợp tác chặt chẽ, có tổ chức, luôn hướng tới mục tiêu phát triển nguồn lực con người song hành với hiệu quả kinh doanh.',
    careers: {
      fields: ['Quản trị & Phát triển nguồn nhân lực chiến lược', 'Quản trị doanh nghiệp & Đối ngoại quốc tế', 'Truyền thông thương hiệu & Quan hệ khách hàng', 'Phát triển đối tác thương mại'],
      nttuMajors: ['Nguồn nhân lực', 'Quản trị kinh doanh', 'Marketing', 'Kinh doanh quốc tế']
    }
  },

  ENFP: {
    code: 'ENFP',
    name: 'Người truyền cảm hứng',
    group: 'Nhóm Ngoại Giao (Diplomats)',
    accent: '#ED1C24',
    iconSymbol: 'sunburst',
    tagline: 'Nhiệt huyết lan tỏa, giàu sáng tạo và luôn nhìn thấy tiềm năng mới mẻ.',
    overview: 'Bạn tràn đầy năng lượng tích cực, trí tò mò sáng tạo và khả năng kết nối chân thành với mọi người xung quanh. Sinh viên ENFP không ngại bước ra khỏi vùng an toàn, luôn mang đến bầu không khí hứng khởi cùng những chiến dịch bùng nổ.',
    strengths: [
      'Khả năng sáng tạo dồi dào, bắt nhịp xu hướng thị trường nhanh chóng.',
      'Giao tiếp cởi mở, nhiệt thành, dễ dàng tạo thiện cảm với đối tác và khách hàng.',
      'Linh hoạt thích ứng với môi trường kinh doanh quốc tế đa văn hóa.',
      'Nhạy bén thấu hiểu cảm xúc và hành vi người tiêu dùng hiện đại.'
    ],
    improvements: [
      'Dễ phân tán sự tập trung khi có quá nhiều ý tưởng hấp dẫn cùng lúc.',
      'Không thích các công việc sổ sách khô khan lặp đi lặp lại mỗi ngày.',
      'Cần rèn luyện kỷ luật bám sát quy trình ở giai đoạn hoàn thiện dự án.'
    ],
    communicationStyle: 'Sống động, truyền cảm, giàu câu chuyện và cảm xúc chân thực. Bạn biến những buổi thảo luận bình thường thành không gian sáng tạo đầy hứng khởi.',
    learningStyle: 'Học tốt nhất qua trải nghiệm thực tế, dự án Marketing – thương mại số, trao đổi quốc tế và làm việc nhóm sáng tạo.',
    workStyle: 'Tự chủ, giàu cảm hứng, hợp tác mở; phát huy rực rỡ ở những vai trò cần sự đổi mới, truyền thông thương hiệu và kết nối thị trường.',
    careers: {
      fields: ['Marketing sáng tạo & Quản trị thương hiệu', 'Thương mại điện tử & Social Commerce', 'Phát triển thị trường quốc tế & Đối ngoại', 'Thu hút nhân tài (Talent Acquisition)'],
      nttuMajors: ['Marketing', 'Thương mại điện tử', 'Kinh doanh quốc tế', 'Nguồn nhân lực']
    }
  },

  ISTJ: {
    code: 'ISTJ',
    name: 'Người trách nhiệm',
    group: 'Nhóm Bảo Hộ (Sentinels)',
    accent: '#004A8F',
    iconSymbol: 'shield',
    tagline: 'Chuẩn mực, kỷ luật, chính xác và là điểm tựa tin cậy trong mọi cam kết.',
    overview: 'Bạn thực tế, cẩn trọng và làm việc với tinh thần trách nhiệm cao độ. Sinh viên ISTJ luôn tôn trọng dữ liệu kiểm chứng và quy trình chuẩn mực — khi bạn đảm nhận một mắt xích trong vận hành hay chuỗi cung ứng, tập thể hoàn toàn yên tâm về độ chính xác và đúng hạn.',
    strengths: [
      'Cẩn thận, tỉ mỉ, độ chính xác cao với số liệu, chứng từ và quy trình vận hành.',
      'Tinh thần kỷ luật tự giác, giữ đúng cam kết và quản lý tiến độ hiệu quả.',
      'Điềm tĩnh, thực tế, không bị xao nhãng bởi những yếu tố cảm tính nhất thời.',
      'Khả năng xây dựng và duy trì hệ thống vận hành ổn định, bền vững.'
    ],
    improvements: [
      'Đôi khi thận trọng quá mức trước những phương pháp mới chưa được kiểm chứng.',
      'Có thể hơi cứng nhắc với quy tắc khi thị trường đòi hỏi ứng biến tức thời.',
      'Ít khi chủ động thể hiện cảm xúc hay nói lời hoa mỹ.'
    ],
    communicationStyle: 'Rõ ràng, cụ thể, đi thẳng vào số liệu xác thực và tiến độ công việc. Bạn nói ít nhưng lời nói luôn có trọng lượng.',
    learningStyle: 'Học hiệu quả nhất với lộ trình có cấu trúc rõ ràng, quy trình nghiệp vụ minh bạch, phân tích dữ liệu và thực hành chuẩn hóa.',
    workStyle: 'Ngăn nắp, tuần tự, tuân thủ tiêu chuẩn chất lượng nghiêm ngặt và hoàn thành xuất sắc từng hạng mục đúng thời hạn.',
    careers: {
      fields: ['Điều phối Logistics, Kho vận & Xuất nhập khẩu', 'Quản trị vận hành doanh nghiệp & Kiểm soát quy trình', 'Phân tích dữ liệu vận hành & Kinh tế số', 'Quản lý hợp đồng & Nghiệp vụ thương mại'],
      nttuMajors: ['Logistics và Quản lý chuỗi cung ứng', 'Quản trị kinh doanh', 'Kinh tế số', 'Kinh doanh thương mại']
    }
  },

  ISFJ: {
    code: 'ISFJ',
    name: 'Người nuôi dưỡng',
    group: 'Nhóm Bảo Hộ (Sentinels)',
    accent: '#19679B',
    iconSymbol: 'heart-shield',
    tagline: 'Tận tụy, chu đáo, giàu lòng nhân ái và âm thầm tạo nên giá trị bền vững.',
    overview: 'Bạn kết hợp sự tỉ mỉ, trách nhiệm thực tế với sự quan tâm chân thành đến con người. Sinh viên ISFJ ghi nhớ từng chi tiết nhỏ, làm việc kiên trì cẩn trọng và luôn đảm bảo đội ngũ nhân sự cũng như khách hàng nhận được sự hỗ trợ chu đáo nhất.',
    strengths: [
      'Chu đáo, quan sát tinh tế và chăm sóc tốt cho nhu cầu của đồng nghiệp, khách hàng.',
      'Kiên nhẫn, tỉ mỉ và cực kỳ đáng tin cậy trong nghiệp vụ chuyên môn.',
      'Khả năng quản lý hồ sơ, chính sách phúc lợi và phối hợp nội bộ hài hòa.',
      'Đạo đức nghề nghiệp vững vàng, làm việc tận tâm không phô trương.'
    ],
    improvements: [
      'Hay ngại từ chối lời nhờ vả dẫn đến quá tải công việc cá nhân.',
      'Khiêm tốn quá mức nên đôi khi thành quả đóng góp chưa được chú ý đúng tầm.',
      'Cần thời gian thích nghi khi quy trình làm việc thay đổi đột ngột.'
    ],
    communicationStyle: 'Lịch thiệp, nhẹ nhàng, chân thành và biết lắng nghe. Bạn tạo cảm giác an toàn, tin cậy cho đồng đội và đối tác.',
    learningStyle: 'Học vững chắc qua hướng dẫn nghiệp vụ rõ ràng, tình huống thực tế cụ thể, làm việc nhóm hài hòa và thực tập doanh nghiệp.',
    workStyle: 'Ổn định, tận tụy, chỉn chu trong từng chi tiết và luôn hỗ trợ tổ chức vận hành êm ái.',
    careers: {
      fields: ['Quản trị nhân sự, Tiền lương & Phúc lợi (C&B)', 'Dịch vụ khách hàng & Hậu cần thương mại', 'Điều phối đơn hàng & Hỗ trợ chuỗi cung ứng', 'Quản trị hành chính – văn phòng hiện đại'],
      nttuMajors: ['Nguồn nhân lực', 'Quản trị kinh doanh', 'Logistics và Quản lý chuỗi cung ứng', 'Kinh doanh thương mại']
    }
  },

  ESTJ: {
    code: 'ESTJ',
    name: 'Người quản lý',
    group: 'Nhóm Bảo Hộ (Sentinels)',
    accent: '#00529C',
    iconSymbol: 'pillar',
    tagline: 'Tổ chức chặt chẽ, thực tế quyết đoán và dẫn dắt tập thể vận hành hiệu quả.',
    overview: 'Bạn là người hành động thực tế, đề cao kỷ cương, quy trình rõ ràng và trách nhiệm minh bạch. Trong môi trường đại học và doanh nghiệp, sinh viên ESTJ nổi bật ở khả năng lập kế hoạch thực thi, quản trị nguồn lực và biến mục tiêu thành doanh số, hiệu suất cụ thể.',
    strengths: [
      'Năng lực tổ chức công việc, phân bổ nguồn lực và giám sát tiến độ xuất sắc.',
      'Thực tế, rõ ràng, quyết đoán và chịu trách nhiệm cao với kết quả chung.',
      'Làm việc năng suất cao, tôn trọng chuẩn mực và cam kết chất lượng.',
      'Đáng tin cậy trong vai trò quản lý vận hành, thương mại và chuỗi cung ứng.'
    ],
    improvements: [
      'Đôi khi áp đặt quy chuẩn quen thuộc lên những thành viên có phong cách linh hoạt.',
      'Dễ sốt ruột khi đồng đội làm việc chậm hoặc thiếu tính hệ thống.',
      'Cần chú ý lắng nghe cảm xúc mềm mỏng hơn khi góp ý trực tiếp.'
    ],
    communicationStyle: 'Thẳng thắn, mạch lạc, định hướng hành động cụ thể: ai làm việc gì, tiêu chuẩn ra sao và hoàn thành khi nào.',
    learningStyle: 'Học tốt nhất qua kiến thức gắn liền thực tiễn quản trị doanh nghiệp, vận hành chuỗi cung ứng và thực tập thực tế.',
    workStyle: 'Có cấu trúc, chuyên nghiệp, tôn trọng kỷ luật tiến độ và tối ưu hóa vận hành tổ chức.',
    careers: {
      fields: ['Quản trị vận hành doanh nghiệp & Dự án', 'Quản lý Logistics, Xuất nhập khẩu & Chuỗi cung ứng', 'Quản lý hệ thống phân phối & Kinh doanh thương mại', 'Quản trị hệ thống nhân sự & Hiệu suất'],
      nttuMajors: ['Quản trị kinh doanh', 'Logistics và Quản lý chuỗi cung ứng', 'Kinh doanh thương mại', 'Nguồn nhân lực']
    }
  },

  ESFJ: {
    code: 'ESFJ',
    name: 'Người quan tâm',
    group: 'Nhóm Bảo Hộ (Sentinels)',
    accent: '#C81E2B',
    iconSymbol: 'hands',
    tagline: 'Gắn kết cộng đồng, chu đáo tận tình và kiến tạo môi trường hợp tác ấm áp.',
    overview: 'Bạn thân thiện, giàu tinh thần trách nhiệm và luôn chú ý để mọi thành viên phối hợp nhịp nhàng. Sinh viên ESFJ vừa có năng lực tổ chức thực tế chu đáo, vừa sở hữu kỹ năng giao tiếp khéo léo giúp phát triển nhân sự và chăm sóc khách hàng xuất sắc.',
    strengths: [
      'Kỹ năng giao tiếp tinh tế, xây dựng mối quan hệ đối tác – khách hàng bền chặt.',
      'Tổ chức sự kiện nội bộ, đào tạo và chăm sóc trải nghiệm khách hàng rất chu đáo.',
      'Tinh thần trách nhiệm cao, nhiệt tình hỗ trợ đồng đội và tập thể.',
      'Thực tế, đáng tin cậy và tạo dựng văn hóa doanh nghiệp tích cực.'
    ],
    improvements: [
      'Dễ bận tâm quá nhiều đến sự đánh giá của người xung quanh.',
      'Ngại xung đột nên đôi khi nhượng bộ quá mức để giữ hòa khí.',
      'Cần học cách ưu tiên mục tiêu chiến lược bên cạnh sự hài lòng tức thời.'
    ],
    communicationStyle: 'Cởi mở, ân cần, rõ ràng và mang tính xây dựng cao. Bạn luôn khích lệ tinh thần đoàn kết trong mọi cuộc trò chuyện.',
    learningStyle: 'Phát huy mạnh mẽ khi học nhóm, thực hành giao tiếp kinh doanh, quản trị con người và kiến tập doanh nghiệp.',
    workStyle: 'Hợp tác ăn ý, có kế hoạch rõ ràng, chu đáo từng khâu dịch vụ khách hàng và quản trị đội ngũ.',
    careers: {
      fields: ['Tuyển dụng, Đào tạo & Chăm sóc nhân sự', 'Chăm sóc khách hàng & Phát triển quan hệ đối tác', 'Quản trị dịch vụ thương mại & Bán lẻ hiện đại', 'Truyền thông sự kiện & Chăm sóc thương hiệu'],
      nttuMajors: ['Nguồn nhân lực', 'Quản trị kinh doanh', 'Kinh doanh thương mại', 'Marketing']
    }
  },

  ISTP: {
    code: 'ISTP',
    name: 'Nhà kỹ thuật',
    group: 'Nhóm Thám Hiểm (Explorers)',
    accent: '#0E5A8A',
    iconSymbol: 'gear',
    tagline: 'Tư duy thực hành sắc bén, bình tĩnh xử lý sự cố và làm chủ công cụ số.',
    overview: 'Bạn có óc quan sát thực tế nhạy bén, tư duy tối ưu quy trình logic và khả năng bắt tay giải quyết vấn đề ngay tại hiện trường. Sinh viên ISTP thích làm chủ công nghệ vận hành, hệ thống thương mại số và điều phối thực địa hiệu quả.',
    strengths: [
      'Khả năng nắm bắt công cụ số, nền tảng thương mại điện tử và quy trình vận hành rất nhanh.',
      'Giữ cái đầu lạnh và phản xạ xử lý sự cố phát sinh cực kỳ hiệu quả.',
      'Thực tế, linh hoạt, tiết kiệm nguồn lực nhờ tìm ra cách làm tối ưu nhất.',
      'Độc lập, tự chủ cao khi triển khai kỹ thuật vận hành thực tế.'
    ],
    improvements: [
      'Dễ cảm thấy gò bó trong những buổi họp lý thuyết dài dòng hoặc quy định cứng nhắc.',
      'Kín tiếng, ít chia sẻ suy nghĩ nên đôi khi đồng đội khó nắm bắt tiến độ của bạn.',
      'Có xu hướng tập trung xử lý ngắn hạn hơn là viết báo cáo kế hoạch dài hạn.'
    ],
    communicationStyle: 'Ngắn gọn, thực tế, đi thẳng vào thao tác và giải pháp thực thi cụ thể.',
    learningStyle: 'Học nhanh nhất qua thực hành hệ thống số, mô phỏng vận hành Logistics, quản trị sàn thương mại điện tử và xử lý tình huống thực tế.',
    workStyle: 'Tự chủ, linh hoạt, đề cao kỹ năng thực chiến và hiệu suất đo đếm được.',
    careers: {
      fields: ['Vận hành hệ thống Logistics & Chuỗi cung ứng thông minh', 'Kỹ thuật vận hành sàn Thương mại điện tử', 'Phân tích công cụ số & Tự động hóa kinh doanh', 'Điều phối hàng hóa & Thương mại thực địa'],
      nttuMajors: ['Logistics và Quản lý chuỗi cung ứng', 'Kinh tế số', 'Thương mại điện tử', 'Kinh doanh thương mại']
    }
  },

  ISFP: {
    code: 'ISFP',
    name: 'Người nghệ sĩ',
    group: 'Nhóm Thám Hiểm (Explorers)',
    accent: '#B39741',
    iconSymbol: 'palette',
    tagline: 'Cảm quan thẩm mỹ tinh tế, chân thật nhẹ nhàng và sáng tạo từ trải nghiệm sống.',
    overview: 'Bạn sống trọn vẹn với hiện tại, có con mắt thẩm mỹ nhạy cảm và sự tinh tế trong việc nắm bắt thị hiếu người tiêu dùng. Sinh viên ISFP tạo dấu ấn riêng qua hình ảnh thương hiệu, trải nghiệm mua sắm trực quan và văn hóa làm việc tử tế.',
    strengths: [
      'Gu thẩm mỹ tự nhiên về hình ảnh thương hiệu, trình bày sản phẩm và trải nghiệm người dùng.',
      'Chân thành, tử tế, tôn trọng không gian riêng của mọi người trong nhóm.',
      'Khả năng biến cảm hứng thẩm mỹ thành nội dung quảng bá và gian hàng số cuốn hút.',
      'Linh hoạt, dễ thích nghi và quan sát tinh tế nhu cầu thực tế của khách hàng.'
    ],
    improvements: [
      'Nhạy cảm với môi trường cạnh tranh gay gắt hoặc sự kiểm soát quá chặt.',
      'Không thích lập kế hoạch hành chính dài hạn cứng nhắc.',
      'Đôi khi giữ kín khó khăn riêng thay vì chủ động nhờ tập thể hỗ trợ.'
    ],
    communicationStyle: 'Dịu dàng, chân thành, tinh tế; bạn thuyết phục khách hàng và đồng đội bằng sản phẩm chỉn chu và sự tận tâm thực tế.',
    learningStyle: 'Học hiệu quả qua dự án thực hành trực quan, thiết kế chiến dịch truyền thông, xây dựng gian hàng thương mại điện tử và trải nghiệm thực tế.',
    workStyle: 'Linh hoạt sáng tạo, chú trọng chất lượng thẩm mỹ sản phẩm và cảm nhận chân thực của khách hàng.',
    careers: {
      fields: ['Thiết kế truyền thông & Sáng tạo hình ảnh Marketing', 'Xây dựng trải nghiệm khách hàng trên sàn E-commerce', 'Văn hóa doanh nghiệp & Chăm sóc đời sống nhân sự', 'Phát triển sản phẩm tiêu dùng & Bán lẻ thẩm mỹ'],
      nttuMajors: ['Marketing', 'Thương mại điện tử', 'Nguồn nhân lực', 'Kinh doanh thương mại']
    }
  },

  ESTP: {
    code: 'ESTP',
    name: 'Người thực thi',
    group: 'Nhóm Thám Hiểm (Explorers)',
    accent: '#D62828',
    iconSymbol: 'bolt',
    tagline: 'Năng động quyết liệt, nhạy bén thực chiến và bứt phá ngay trên thương trường.',
    overview: 'Bạn là người của hành động thực tế, thích dấn thân vào thương trường trực tiếp và có khả năng nắm bắt cơ hội kinh doanh cực nhanh. Sinh viên ESTP tự tin, giỏi đàm phán thương mại và luôn tỏa sáng khi đối mặt với những mục tiêu doanh số thử thách.',
    strengths: [
      'Phản xạ nhạy bén với biến động thị trường, xử lý tình huống phát sinh cực nhanh.',
      'Kỹ năng giao tiếp, đàm phán thương mại, chốt giao dịch và mở rộng mạng lưới đối tác.',
      'Tinh thần thực chiến mạnh mẽ — học đi đôi với hành ngay lập tức.',
      'Dám nghĩ dám làm, truyền năng lượng sôi nổi cho đội ngũ kinh doanh.'
    ],
    improvements: [
      'Dễ mất kiên nhẫn với các tài liệu lý thuyết dài hoặc quy trình chờ đợi lâu.',
      'Đôi khi quyết định quá nhanh trước khi đánh giá hết rủi ro dài hạn.',
      'Cần duy trì sự tập trung đều đặn cho các kế hoạch chiến lược dài hơi.'
    ],
    communicationStyle: 'Trực diện, sinh động, linh hoạt và giàu sức thuyết phục trên bàn đàm phán.',
    learningStyle: 'Học qua thực chiến: kiến tập doanh nghiệp, mô phỏng đàm phán thương mại, chiến dịch bán hàng trực tuyến và dự án thị trường thực tế.',
    workStyle: 'Nhịp độ nhanh, linh hoạt, hướng tới kết quả doanh thu thực chất và môi trường giao thương sôi động.',
    careers: {
      fields: ['Đàm phán thương mại, Bán hàng & Phát triển đại lý', 'Giao thương xuất nhập khẩu & Phát triển thị trường quốc tế', 'Điều phối Logistics hiện trường & Vận tải quốc tế', 'Kinh doanh trực tuyến & Livestream Commerce'],
      nttuMajors: ['Kinh doanh thương mại', 'Kinh doanh quốc tế', 'Marketing', 'Logistics và Quản lý chuỗi cung ứng']
    }
  },

  ESFP: {
    code: 'ESFP',
    name: 'Người trình diễn',
    group: 'Nhóm Thám Hiểm (Explorers)',
    accent: '#E03131',
    iconSymbol: 'star',
    tagline: 'Tỏa sáng năng lượng tích cực, kết nối con người và khuấy động thị trường.',
    overview: 'Bạn nhiệt thành, lạc quan, giàu sức hút giao tiếp và luôn biến mọi hoạt động thương mại – truyền thông trở nên sống động, cuốn hút. Sinh viên ESFP nhạy bén với xu hướng tiêu dùng hiện đại và phát huy tài năng xuất sắc trong Marketing, sự kiện và kinh doanh thương mại.',
    strengths: [
      'Khả năng khuấy động tinh thần tập thể, giao tiếp tự nhiên và tạo thiện cảm tức thì với khách hàng.',
      'Quan sát tinh tế tâm lý người mua để tư vấn và thuyết phục khéo léo.',
      'Năng lực biểu đạt truyền thông sự kiện, PR và thương mại số đầy cuốn hút.',
      'Thích nghi linh hoạt, thực tế và tràn đầy năng lượng tích cực.'
    ],
    improvements: [
      'Dễ xao nhãng khi phải làm việc độc lập một mình với bảng biểu khô khan.',
      'Không hứng thú với các quy trình hành chính phức tạp kéo dài.',
      'Cần rèn luyện kỷ luật lập kế hoạch quản trị tài chính và thời gian dài hạn.'
    ],
    communicationStyle: 'Thân thiện, hào hứng, chân thành và đầy lôi cuốn. Bạn dễ dàng kết nối khách hàng, đối tác và đồng nghiệp.',
    learningStyle: 'Học tốt nhất qua tương tác trực tiếp, tổ chức sự kiện thương hiệu, thực hành bán hàng – truyền thông số và làm việc nhóm sôi nổi.',
    workStyle: 'Năng động, giàu tính kết nối con người, phát huy tối đa ở môi trường truyền thông tiếp thị, thương mại hiện đại và văn hóa nhân sự.',
    careers: {
      fields: ['Truyền thông sự kiện, PR & Influencer Marketing', 'Phát triển khách hàng & Kinh doanh thương mại dịch vụ', 'Thương mại điện tử tương tác (Social & Live Commerce)', 'Gắn kết văn hóa nội bộ & Tuyển dụng thương hiệu'],
      nttuMajors: ['Marketing', 'Kinh doanh thương mại', 'Thương mại điện tử', 'Nguồn nhân lực']
    }
  }
};

module.exports = {
  MBTI_PROFILES
};
