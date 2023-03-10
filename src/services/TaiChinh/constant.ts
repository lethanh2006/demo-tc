export enum EDinhKy {
  THANG = 'Tháng',
  QUY = 'Quý',
  NAM = 'Năm',
  KY_HOC = 'Kỳ học',
  NAM_HOC = 'Năm học',
}

export enum EMaDoiTuongApDung {
  HINH_THUC_DAO_TAO = 'hinhThucDaoTao',
  NIEN_KHOA = 'nienKhoa',
  NGANH = 'nganh',
  KHOA = 'khoa',
  LOP_HANH_CHINH = 'lopHanhChinh',
  LOP_TIN_CHI = 'lopTinChi',
  NGUOI_DUNG_CU_THE = 'nguoiDungCuThe',
}

export const EDoiTuongApDung = {
  [EMaDoiTuongApDung.HINH_THUC_DAO_TAO]: 'Hệ đào tạo',
  [EMaDoiTuongApDung.NIEN_KHOA]: 'Niên khóa',
  [EMaDoiTuongApDung.NGANH]: 'Ngành',
  [EMaDoiTuongApDung.KHOA]: 'Khoa',
  [EMaDoiTuongApDung.LOP_HANH_CHINH]: 'Lớp hành chính',
  [EMaDoiTuongApDung.LOP_TIN_CHI]: 'Lớp tín chỉ',
  [EMaDoiTuongApDung.NGUOI_DUNG_CU_THE]: 'Người dùng cụ thể',
};

export enum EMaDoiTuongApDungCanBo {
  DON_VI_KHOA = 'donViKhoa',
  VAI_TRO = 'vaiTro',
  HOC_HAM = 'hocHam',
  HOC_VI = 'hocVi',
  NGUOI_DUNG_CU_THE = 'nguoiDungCuThe',
}

export const EDoiTuongApDungCanBo = {
  [EMaDoiTuongApDungCanBo.DON_VI_KHOA]: 'Đơn vị / Khoa',
  [EMaDoiTuongApDungCanBo.VAI_TRO]: 'Vai trò',
  [EMaDoiTuongApDungCanBo.HOC_HAM]: 'Học hàm',
  [EMaDoiTuongApDungCanBo.HOC_VI]: 'Học vị',
  [EMaDoiTuongApDungCanBo.NGUOI_DUNG_CU_THE]: 'Người dùng cụ thể',
};

export enum EPhamViKhoanChi {
  SINH_VIEN = 'Sinh viên',
  CAN_BO = 'Cán bộ, giảng viên',
}

export enum EMaTrangThaiThanhToan {
  CHUA_THANH_TOAN_DU = 'open',
  DA_THANH_TOAN_DU = 'paid',
  THANH_TOAN_THUA = 'overpaid',
  DONG = 'closed',
}

export const ETrangThaiThanhToan = {
  [EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU]: 'Chưa thanh toán đủ',
  [EMaTrangThaiThanhToan.DA_THANH_TOAN_DU]: 'Đã thanh toán đủ',
  [EMaTrangThaiThanhToan.THANH_TOAN_THUA]: 'Thanh toán thừa',
  [EMaTrangThaiThanhToan.DONG]: 'Đóng',
};

export const ELoaiGiaoDich = {
  editPaid: 'asd',
  pay: 'asd',
  refund: 'asd',
};

export const ELoaiThanhToan = {
  bank: 'Tài khoản ngân hàng',
  manual: 'Chuyên viên cập nhật',
};
