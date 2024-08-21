import type { EMaTrangThaiThanhToan } from '../../constant';
import { type ChiTietThu } from '../../Thu/ChiTietThu/typings';
import { type KhoanChi } from '../KhoanChi/typings';
import { type MucChi } from '../MucChi/typings';

declare module BangLuongPhaseSecond {
	export interface IRecord {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
    thang: number|any;
		ghiChu: string;
		isKhoiTao: boolean;
		createdAt: string;
		updatedAt: string;
		phuCapAnTrua: {
			_id: string;
			tyLe: number;
			dinhMuc: number;
			thanhTien: number;
			ghiChu: string;
			isKhoiTao: boolean;
			createdAt: string;
			updatedAt: string;
		};
		phuCapHocVien: {
			_id: string;
			tyLe: number;
			soThangDuocHuong: number;
			thanhTien: number;
			heSoLuong: number;
			luongHeSo: number;
			tienPhuCap: number;
			heSoPhuCap: number;
			ghiChu: null;
			isKhoiTao: true;
			createdAt: string;
			updatedAt: string;
		};
		phuCapTangThem: {
			_id: string;
			mucChi: number;
			tyLe: number;
			thanhTien: number;
			soThangDuocHuong: number;
			heSoDanhGia: number;
			tenHeSoDanhGia: string;
			tongHeSo: number;
			ghiChu: string;
			isKhoiTao: true;
			createdAt: string;
			updatedAt: string;
		};
		phuCapQuyCheKhoan: {
			_id: string;
			thanhTien: number;
			ghiChu: string;
			isKhoiTao: boolean;
			createdAt: string;
			updatedAt: string;
		};
		tienPhuCapAnTrua: number;
		tienPhuCapHocVien: number;
		tienPhuCapQuyCheKhoan: number;
		tienPhuCapTangThem: number;
		tongTien: number;
		thuNhapKhac: number;
		thueTNCN: number;
		tongTien: number;

		[k: string]: any;
	}
}
