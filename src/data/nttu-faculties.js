// Danh sách 8 ngành đào tạo chuẩn hóa và danh mục Khoa/Năm học tại Trường Đại học Nguyễn Tất Thành (NTTU)

const NTTU_MAJORS = [
  'Quản trị kinh doanh',
  'Marketing',
  'Thương mại điện tử',
  'Kinh doanh quốc tế',
  'Logistics và Quản lý chuỗi cung ứng',
  'Nguồn nhân lực',
  'Kinh tế số',
  'Kinh doanh thương mại'
];

const NTTU_FACULTIES = [
  {
    code: 'QTKD',
    name: 'Khoa Quản trị kinh doanh',
    majors: NTTU_MAJORS
  },
  {
    code: 'TCKT',
    name: 'Khoa Tài chính – Kế toán',
    majors: NTTU_MAJORS
  },
  {
    code: 'NIIE',
    name: 'Viện Đào tạo Quốc tế NTT (NIIE)',
    majors: NTTU_MAJORS
  },
  {
    code: 'CNTT',
    name: 'Khoa Công nghệ thông tin',
    majors: NTTU_MAJORS
  },
  {
    code: 'LUAT',
    name: 'Khoa Luật',
    majors: NTTU_MAJORS
  },
  {
    code: 'NN',
    name: 'Khoa Ngoại ngữ',
    majors: NTTU_MAJORS
  },
  {
    code: 'TTST',
    name: 'Khoa Truyền thông sáng tạo',
    majors: NTTU_MAJORS
  },
  {
    code: 'DL',
    name: 'Khoa Du lịch và Việt Nam học',
    majors: NTTU_MAJORS
  },
  {
    code: 'KHAC',
    name: 'Khoa / Viện khác',
    majors: NTTU_MAJORS
  }
];

const ACADEMIC_YEARS = [
  'Năm 1',
  'Năm 2',
  'Năm 3',
  'Năm 4',
  'Tân sinh viên / Thí sinh tìm hiểu ngành',
  'Cựu sinh viên / Học viên sau đại học'
];

module.exports = {
  NTTU_MAJORS,
  NTTU_FACULTIES,
  ACADEMIC_YEARS
};
