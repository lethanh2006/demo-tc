import { PhuCapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapTangThem/typings';

declare module QuyetToan {
	export interface IRecord {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
		mucChi: number;
		tongTien: number;
		soDaHuong: number;
		conLai: number;
		heSoDanhGia: number;
		tenHeSoDanhGia: string;
		heSoDanhGiaId: string;
		ghiChu: string;
		phuCap: any;
		soTaiKhoan: string;
		tenNganHang: string;
		stt: number;
		thongTinPhuCapTangThem: PhuCapTangThem.IRecord[];

		createdAt: string;
		updatedAt: string;

		[k: string]: any;
	}

	export interface IRecordTrangThai {
		_id: string;
		ghiChu: null;
		nam: 2024;
		thang: null;
		duyetLanHai: null;
		duyetLanMot: null;
		duyetTruyLinh: Setting.IThongTinBuocQuyTrinhDetail[];

		quyTrinh: {
			id: string;
			buoc: number;
			idDonVi: string;
			quyenSua: boolean;
			tenDonVi: string;
			yeuCauTruongDonVi: boolean;
		}[];
		chotBangLuong: any;
		isTruyLinh: boolean;
		createdAt: string;
		updatedAt: string;
		quyenThaoTacTruyLinh: boolean;
		quyenSuaTruyLinh: boolean;
		buocHienTai: number;
		trangThaiDuyetTruyLinh: string;
		ssoId: string;
		hoTen: string;
	}
}
