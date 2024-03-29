declare module PhuCapAnTrua {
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
		dinhMuc: number;
		thanhTien: number;
		ghiChu: string;
		isKhoiTao: boolean;
		createdAt: string;
		updatedAt: string;

		[k: string]: any;
	}
}
