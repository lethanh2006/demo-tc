export enum ELoaiPhanHoi {
	DVMC = 'Dịch vụ 1 cửa',
	KHAC = 'Khác',
	KY_THUAT = 'Kỹ thuật',
}

export enum EVaiTroBieuMau {
	SINH_VIEN = 'sinh_vien',
	NHAN_VIEN = 'nhan_vien',
}

export const TenVaiTroBieuMau = {
	[EVaiTroBieuMau.SINH_VIEN]: 'Sinh viên',
	[EVaiTroBieuMau.NHAN_VIEN]: 'Cán bộ, giảng viên',
};
