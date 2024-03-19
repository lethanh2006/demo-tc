import {DienBienPhuCapTangThem} from "@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing";

declare module PhuCapTangThem {
	export interface IRecord {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
		thang: number;
		mucChi: number;
		tyLe: number;
		thanhTien: number;
		soThangDuocHuong: number;
		heSoDanhGia: number;
		tenHeSoDanhGia: string;
		heSoDanhGiaId: number;
		tongHeSo: number;
		ghiChu: string;
		isKhoiTao: boolean;
		phuCap: DienBienPhuCapTangThem.IRecord[];
		createdAt: string;
		updatedAt: string;

		[k: string]: any;
	}
	export interface IPhuCap {
		_id: string;
		thongTinNhanSuId: string;
		idGoc: string;
		mucHuong: number;
		heSo: number;
		loaiPhuCapTangThemId: string;
		mucPhuCapTangThemId: string;
		phucaptangthemTinhBHXH: boolean;
		tuNgay: string;
		denNgay: string;
		fileDinhKem: string;
		denNgayBackUp: string;
		ssoId: string;
		idDotXetNangLuong: string;
		daXetDuyet: boolean;
		isHoiDongXetDuyet: boolean;
		createdAt: string;
		updatedAt: string;
		thongTinNhanSu: {
			maCanBo: string;
			hoTen: string;
			donViChinhId: string;
			ssoId: string;
			donViChinh: {
				maDonVi: string;
				ten: string;
			};
			donViViTri: {
				tenChucVu: string;
			};
		};
		loaiPhuCapTangThem: {
			_id: string;
			ma: string;
			ten: string;
			soThuTu: number;
			moTa: string;
			suDung: boolean;
			thoiGianLenPhuCapTangThem: string;
			heSoPhanTramHuong: string;
			coMucPhuCapTangThem: boolean;
			phuCapTangThemBHXH: boolean;
			hinhThucHuong: string;
			createdAt: string;
			updatedAt: string;
		};
		mucPhuCapTangThem: {
			_id: string;
			ten: string;
			mucPhuCapTangThem: number;
			trangThai: boolean;
			loaiPhuCapTangThemId: string;
			createdAt: string;
			updatedAt: string;
		};
	}
}
