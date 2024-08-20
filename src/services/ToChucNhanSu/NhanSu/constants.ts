export enum ECapHanhChinh {
  CAP_1 = 1,
  CAP_2 = 2,
  CAP_3 = 3,
}

export enum ETrangThaiXuLy {
  CHO_XU_LY = 'Chờ xử lý',
  DUYET = 'Duyệt',
  TU_CHOI = 'Từ chối',
  YEU_CAU_CHINH_SUA = 'Yêu cầu chỉnh sửa',
}

export enum ETrangThaiHopdong {
  CO_HIEU_LUC = 'Có hiệu lực',
  HET_HIEU_LUC = 'Hết hiệu lực',
  VO_HIEU_LUC = 'Vô hiệu lực',
}

export enum ELoaiLuong {
  LUONG_THEO_NGACH_BAC = 'Lương theo ngạch bậc',
  LUONG_THEO_VI_TRI_VIEC_LAM = 'Lương theo vị trí việc làm',
}


export enum ELoaiLuongHSNS {
  LUONG_THEO_NGACH_BAC = 'Lương theo ngạch bậc',
  LUONG_THEO_VI_TRI_VIEC_LAM = 'Lương theo vị trí việc làm',
}

export enum ELoaiCanBoKhac {
  // CAN_BO = 'Cán bộ',
  // THINH_GIANG = 'Thỉnh giảng',
  CHUYEN_GIA = 'Chuyên gia',
  CONG_TAC_VIEN = 'Cộng tác viên',
  TINH_NGUYEN_VIEN = 'Tình nguyện viên',
}

export enum ELoaiNhanSu {
  CAN_BO = 'Cán bộ',
  THINH_GIANG = 'Thỉnh giảng',
  CHUYEN_GIA = 'Chuyên gia',
  CONG_TAC_VIEN = 'Cộng tác viên',
  TINH_NGUYEN_VIEN = 'Tình nguyện viên',
}

export enum ELoaiNhanSuDonus {
  CAN_BO = 'Cán bộ cơ hữu',
  THINH_GIANG = 'Thỉnh giảng',
  CHUYEN_GIA = 'Chuyên gia',
  CONG_TAC_VIEN = 'Cộng tác viên',
  TINH_NGUYEN_VIEN = 'Tình nguyện viên',
}

export const ColorLoaiNhanSu = ['#007eb9', '#84C318', '#20B2AA', '#F6AF65', '#800000'];

export const ColorTrangThaiNhanSu = [
  '#007eb9',
  '#84C318',
  '#20B2AA',
  '#F6AF65',
  '#800000',
  '#FF6F6F',
  '#8B008B',
  '#4B0082',
  '#7FFF00',
  '#0000FF',
  '#B8860B',
];

export enum ETrangThaiChinhSua {
  BAN_NHAP = 'Bản nháp', //
  CHO_XU_LY = 'Chờ xử lý', //
  YEU_CAU_CHINH_SUA = 'Yêu cầu chỉnh sửa', //
  DUYET = 'Duyệt',
  KHONG_DUYET = 'Không duyệt',
  DUYET_DANG_AP_DUNG = 'Duyệt - đang áp dụng',
}

export const ColorTrangThaiChinhSua = {
  [ETrangThaiChinhSua.BAN_NHAP]: 'default',
  [ETrangThaiChinhSua.CHO_XU_LY]: 'yellow',
  [ETrangThaiChinhSua.YEU_CAU_CHINH_SUA]: 'volcano',
  [ETrangThaiChinhSua.DUYET]: 'blue',
  [ETrangThaiChinhSua.KHONG_DUYET]: 'red',
  [ETrangThaiChinhSua.DUYET_DANG_AP_DUNG]: 'green',
};
export enum EColorChinhSuaLichSu {
  COLOR = '#007EB9', //
}

export enum ELoaiHoSo {
  CAN_BO = 'Cán bộ',
  THINH_GIANG = 'Thỉnh giảng',
  KHAC = 'Khác',
}


export enum ETrangThaiNhanSu {
  DANG_LAM_VIEC = 'Đang làm việc',
  DA_CHUYEN_DI = 'Đã chuyển đi',
  DA_DIEU_DONG = 'Đã điều động',
  CHO_NGHI_HUU = 'Chờ nghỉ hưu',
  DA_NGHI_HUU = 'Đã nghỉ hưu',
  DA_BIET_PHAI = 'Đã biệt phái',
  CHUYEN_DEN = 'Chuyển đến',
  THOI_VIEC = 'Thôi việc',
  DANG_DI_HOC = 'Đang đi học',
  KHAC = 'Khác',
  NGHI_KHONG_LUONG = 'Nghỉ không lương',
  NGHI_THEO_CHE_DO = 'Nghỉ theo chế độ',
  HET_HAN_HOP_DONG = 'Hết hạn hợp đồng',
}

export const MapColorETrangThaiNhanSu = {
  [ETrangThaiNhanSu.DANG_LAM_VIEC]: 'green',
  [ETrangThaiNhanSu.DA_CHUYEN_DI]: 'orange',
  [ETrangThaiNhanSu.DA_DIEU_DONG]: 'orange',
  [ETrangThaiNhanSu.CHO_NGHI_HUU]: 'orange',
  [ETrangThaiNhanSu.DA_NGHI_HUU]: 'red',
  [ETrangThaiNhanSu.DA_BIET_PHAI]: 'blue',
  [ETrangThaiNhanSu.CHUYEN_DEN]: 'blue',
  [ETrangThaiNhanSu.THOI_VIEC]: 'red',
  [ETrangThaiNhanSu.DANG_DI_HOC]: 'blue',
  [ETrangThaiNhanSu.KHAC]: 'blue',
  [ETrangThaiNhanSu.NGHI_KHONG_LUONG]: 'yellow',
  [ETrangThaiNhanSu.NGHI_THEO_CHE_DO]: 'yellow',
  [ETrangThaiNhanSu.HET_HAN_HOP_DONG]: 'red',
};

export enum ELoaiCanBoGiangVien {
  CONG_CHUC = 'Công chức',
  VIEN_CHUC = 'Viên chức',
  NGUOI_LAO_DONG = 'Người lao động',
}
