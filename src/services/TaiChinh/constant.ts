export enum EDinhKy {
  THANG = 'Tháng',
  QUY = 'Quý',
  NAM = 'Năm',
  KY_HOC = 'Kỳ học',
  NAM_HOC = 'Năm học',
}

export enum EThuocTinhLocKhoanThu {
  CO_SO_DAO_TAO = 'coSoDaoTao',
  NAM_HOC = 'namHoc',
  HOC_KY = 'hocKy',
  HINH_THUC_DAO_TAO = 'hinhThucDaoTao',
  NIEN_KHOA = 'nienKhoa',
  KHOA = 'khoa',
  NGANH = 'nganh',
}

export const ThuocTinhLocKhoanThu = {
  [EThuocTinhLocKhoanThu.CO_SO_DAO_TAO]: 'Cơ sở đào tạo',
  [EThuocTinhLocKhoanThu.NAM_HOC]: 'Năm học',
  [EThuocTinhLocKhoanThu.HOC_KY]: 'Học kỳ',
  [EThuocTinhLocKhoanThu.HINH_THUC_DAO_TAO]: 'Hình thức đào tạo',
  [EThuocTinhLocKhoanThu.NIEN_KHOA]: 'Niên khóa',
  [EThuocTinhLocKhoanThu.KHOA]: 'Khoa',
  [EThuocTinhLocKhoanThu.NGANH]: 'Ngành',
};
