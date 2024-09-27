import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import type { ECurrency } from '@/services/TaiChinh/constant';
import type { NganhDaoTao } from '../Nganh/typing';

declare module MucThuHocPhi {
	export interface IRecord {
		_id: string;
		// ten: string;
		// maKhoaNganh: string;
		// khoaNganh?: KhoaNganh.IRecord;
		maNamHoc: string;
		namHoc?: NamHoc.IRecord;

		maKhoaSinhVien: string;
		khoaSinhVien?: KhoaSinhVien.IRecord;
		maNganh: string;
		nganh?: NganhDaoTao.IRecordCoSo;

		maMucThuCoBan: string;
		mucThuCoBan?: MucThu.IRecord;
		// Giống bên tài chính
		currency: ECurrency;
		unitAmount: number;

		// heSoNhuCau: number;
		heSoTienTrinh: number;
		heSoHocLai: number;
		// heSoHocVuot: number;
		heSoHocCaiThien: number;
		// heSoChuaTheoTienTrinh: number;
		// heSoNgoaiChuongTrinh: number;

		maTinhChat: string;
		maCSDT: string;

		// Interface gửi đi
		danhSachMaNganh?: string[];
		danhSachMaKhoa?: string[];
	}

	export interface IHocPhiNhuCau {
		_id: string;
		maNamHoc: string;
		namHoc?: NamHoc.IRecord;
		listMaNganh?: string[];
		// listMaLoaiKhoaNganh?: string[];

		maTrinhDo: string;
		trinhDo?: TrinhDoDaoTao.IRecordCoSo;
		maHinhThuc: string;
		hinhThuc?: HinhThucDaoTao.IRecordCoSo;
		maTinhChat: string;
		tinhChat?: TinhChatChuongTrinh.IRecord;
		maCSDT: string;
		csdt?: CoSoDaoTao.IRecord;

		mucThuGoc: number;
		mucTinChi: Partial<TSiSoToiThieu>[];
		mienGiamSiSo?: Partial<TMienGiam>[];
	}

	export type TSiSoToiThieu = {
		soTinChi: number;
		siSo: number;
	};

	export type TMienGiam = {
		siSo: number;
		soTinChi: number;
		phanTramMienGiam: number;
	};
}
