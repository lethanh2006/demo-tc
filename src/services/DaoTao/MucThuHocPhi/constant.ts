import type { MucThuHocPhi } from './typing';

export enum ETrangThaiDuyetMucHocPhi {
	CHUA_KHOI_TAO = 'Chưa khởi tạo',
	DA_KHOI_TAO = 'Đã khởi tạo',
	DA_DUYET = 'Đã duyệt',
}

export const titleMucThuTaiChinh: Partial<Record<keyof MucThuHocPhi.IRecord, string>> = {
	// heSoNhuCau: 'Nhu cầu',
	heSoTienTrinh: 'Học lần đầu',
	heSoHocCaiThien: 'Học cải thiện',
	heSoHocLai: 'Học lại',
	// heSoHocVuot: 'Học vượt',
	// heSoNgoaiChuongTrinh: 'Ngoài chương tình',
	// heSoChuaTheoTienTrinh: 'Chưa theo tiến trình',
};

export enum ETrangThaiDotThanhToan {
	CHUA_KHOI_TAO = 'CHUA_KHOI_TAO',
	DA_KHOI_TAO = 'DA_KHOI_TAO',
}
