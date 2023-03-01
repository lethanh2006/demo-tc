export enum EDinhKy {
  THANG = 'Tháng',
  QUY = 'Quý',
  NAM = 'Năm',
  KY_HOC = 'Kỳ học',
  NAM_HOC = 'Năm học',
}

export enum EMaDoiTuongApDung {
  // CO_SO_DAO_TAO = 'coSoDaoTao',
  // NAM_HOC = 'namHoc',
  // HOC_KY = 'hocKy',
  HINH_THUC_DAO_TAO = 'hinhThucDaoTao',
  NIEN_KHOA = 'nienKhoa',
  NGANH = 'nganh',
  KHOA = 'khoa',
  LOP_HANH_CHINH = 'lopHanhChinh',
  LOP_TIN_CHI = 'lopTinChi',
  NGUOI_DUNG_CU_THE = 'nguoiDungCuThe',
}

export const EDoiTuongApDung = {
  // [EMaDoiTuongApDung.CO_SO_DAO_TAO]: 'Cơ sở đào tạo',
  // [EMaDoiTuongApDung.NAM_HOC]: 'Năm học',
  // [EMaDoiTuongApDung.HOC_KY]: 'Học kỳ',
  [EMaDoiTuongApDung.HINH_THUC_DAO_TAO]: 'Hệ đào tạo',
  [EMaDoiTuongApDung.NIEN_KHOA]: 'Niên khóa',
  [EMaDoiTuongApDung.NGANH]: 'Ngành',
  [EMaDoiTuongApDung.KHOA]: 'Khoa',
  [EMaDoiTuongApDung.LOP_HANH_CHINH]: 'Lớp hành chính',
  [EMaDoiTuongApDung.LOP_TIN_CHI]: 'Lớp tín chỉ',
  [EMaDoiTuongApDung.NGUOI_DUNG_CU_THE]: 'Người dùng cụ thể',
};
