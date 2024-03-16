import type { EMaTrangThaiThanhToan } from '../../constant';
import { type ChiTietThu } from '../../Thu/ChiTietThu/typings';
import { type KhoanChi } from '../KhoanChi/typings';
import { type MucChi } from '../MucChi/typings';

declare module BangLuongPhaseSecond {
	export interface IRecord {
		_id: '65f4240f549af1dd148be622';
		ssoId: '6a71413f-4cee-4750-b4a1-686070813e2a';
		maCanBo: '20180317051';
		hoTen: 'Hà Thị Thanh Vân';
		tenDonVi: 'Ban Giám đốc Học viện';
		idDonVi: '652e1cccf1730e6b5d9000a2';
		nam: 2024;
		thang: 3;
		ghiChu: null;
		isKhoiTao: true;
		createdAt: '2024-03-15T10:33:51.401Z';
		updatedAt: '2024-03-15T11:26:37.346Z';
		phuCapAnTrua: {
			_id: '65f4306da0fa583f6ad495f6';
			tyLe: 0;
			dinhMuc: 190000;
			thanhTien: 0;
			ghiChu: null;
			isKhoiTao: true;
			createdAt: '2024-03-15T11:26:37.348Z';
			updatedAt: '2024-03-15T11:26:37.348Z';
		};
		phuCapHocVien: {
			_id: '65f43068a0fa583f6ad490a0';
			tyLe: 0;
			soThangDuocHuong: 0;
			thanhTien: 0;
			heSoLuong: 0;
			luongHeSo: 0;
			tienPhuCap: 0;
			heSoPhuCap: 0;
			ghiChu: null;
			isKhoiTao: true;
			createdAt: '2024-03-15T11:26:32.738Z';
			updatedAt: '2024-03-15T11:26:32.738Z';
		};
		phuCapTangThem: {
			_id: '65f4300aa0fa583f6ad485f4';
			mucChi: 160000;
			tyLe: 0;
			thanhTien: 0;
			soThangDuocHuong: 0;
			heSoDanhGia: 0;
			tenHeSoDanhGia: null;
			tongHeSo: 0;
			ghiChu: null;
			isKhoiTao: true;
			createdAt: '2024-03-15T11:24:58.356Z';
			updatedAt: '2024-03-15T11:24:58.356Z';
		};
		phuCapQuyCheKhoan: {
			_id: '65f4305aa0fa583f6ad48b4a';
			thanhTien: 0;
			ghiChu: null;
			isKhoiTao: true;
			createdAt: '2024-03-15T11:26:18.361Z';
			updatedAt: '2024-03-15T11:26:18.361Z';
		};
		tienPhuCapAnTrua: 0;
		tienPhuCapHocVien: 0;
		tienPhuCapQuyCheKhoan: 0;
		tienPhuCapTangThem: 0;
		tongTien: 0;

		[k: string]: any;
	}
}
