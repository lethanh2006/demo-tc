declare module PhuCapHocVien {
	export interface IRecord {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
		thang: number;
		tyLe: number;
		soThangDuocHuong: number;
		thanhTien: number;
		heSoLuong: number;
		luongHeSo: number;
		tienPhuCap: number;
		heSoPhuCap: number;
		ghiChu: string;
		isKhoiTao: boolean;
		createdAt: string;
		updatedAt: string;

		[k: string]: any;
	}
}
