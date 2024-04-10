export enum ELoai {
	TOAN_TU = 'Toán tử',
	GIA_TRI = 'Giá trị',
}

export enum LoaiToanTu {
	CONG = '+',
	TRU = '-',
	NHAN = '*',
	CHIA = '/',
	LUY_THUA = '^',
	MO_NGOAC = '(',
	DONG_NGOAC = ')',
}

export enum LoaiGiaTri {
	HE_SO = 'heSo',
	TY_LE = 'tyLe',
	LCB = 'LCB',
	CONG_THUC_TE = 'congThucTe',
	CONG_BASE = 'congBase',
	HE_SO_LUONG = 'luongNgachBac',
}
export const MapTitleLoaiGiaTri = {
	[LoaiGiaTri.HE_SO]: 'Hệ số',
	[LoaiGiaTri.TY_LE]: 'Tỷ lệ',
	[LoaiGiaTri.LCB]: 'Lương cơ bản',
	[LoaiGiaTri.CONG_THUC_TE]: 'Công thực tế',
	[LoaiGiaTri.CONG_BASE]: 'Công cơ bản',
	[LoaiGiaTri.HE_SO_LUONG]: 'Lương ngạch bậc',
};

export enum ETypeView {
	LUONG_NGACH_BAC_PHU_CAP = 'Lương theo ngạch bậc, phụ cấp',
	BANG_THANH_TOAN_LAM_NGOAI_GIO = 'Bảng thanh toán tiền làm ngoài giờ',
	BANG_LUONG = 'Bảng lương',
}

export const MapETypeView = {
	[ETypeView.LUONG_NGACH_BAC_PHU_CAP]: 'Lương cơ bản',
	[ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO]: 'Làm thêm giờ',
	[ETypeView.BANG_LUONG]: 'Bảng lương',
};

export enum ETrangThaiDuyetLuong {
	DUYET = 'Duyệt',
	YEU_CAU_CHINH_SUA = 'Yêu cầu chỉnh sửa',
	CHO_DUYET = 'Chờ duyệt',
	CHUA_GUI = 'Chưa gửi',
	CHO_XY_LY = 'Chờ xử lý',
	DA_GUI = 'Đã gửi',
	CHO_GUI_LAI = 'Chờ gửi lại',
}

export const MapColorETrangThaiDuyetLuong = {
	[ETrangThaiDuyetLuong.CHO_DUYET]: 'blue',
	[ETrangThaiDuyetLuong.CHO_XY_LY]: 'blue',
	[ETrangThaiDuyetLuong.DUYET]: 'green',
	[ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA]: 'red',
	[ETrangThaiDuyetLuong.CHUA_GUI]: 'yellow',
	[ETrangThaiDuyetLuong.DA_GUI]: 'green',
	[ETrangThaiDuyetLuong.CHO_GUI_LAI]: 'yellow',
};

export enum EStepBangLuongHai {
	PHU_CAP_AN_TRUA = 'Phụ cấp ăn trưa',
	PHU_CAP_TANG_THEM = 'Phụ cấp tăng thêm',
	PHU_CAP_HOC_VIEN = 'Phụ cấp học viện',
	PHU_CAP_QUY_CHE_KHOAN = 'Phụ cấp quy chế, khoán',
	BANG_LUONG = 'Bảng lương',
}
export const MapEStepBangLuongHai = {
	[EStepBangLuongHai.PHU_CAP_AN_TRUA]: 'Phụ cấp ăn trưa',
	[EStepBangLuongHai.PHU_CAP_TANG_THEM]: 'Mức tạm ứng tiền phụ cấp tăng thêm',
	[EStepBangLuongHai.PHU_CAP_HOC_VIEN]: 'Phụ cấp học viện',
	[EStepBangLuongHai.PHU_CAP_QUY_CHE_KHOAN]: 'Phụ cấp quy chế, khoán',
	[EStepBangLuongHai.BANG_LUONG]: 'Bảng thanh toán lương tăng thêm',
};
