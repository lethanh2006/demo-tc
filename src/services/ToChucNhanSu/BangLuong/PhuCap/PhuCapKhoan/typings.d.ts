import { DienBienKhoan } from '@/services/ToChucNhanSu/Khoan/DienBienKhoan/typing';

declare module PhuCapKhoan {
	export interface IRecord {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
		thang: number;
		thanhTien: number;
		ghiChu: string;
		isKhoiTao: boolean;
		phuCap: DienBienKhoan.IRecord[];
		createdAt: string;
		updatedAt: string;

		[k: string]: any;
	}
}
