import type { EMaTrangThaiThanhToan } from '../../constant';
import { type ChiTietThu } from '../../Thu/ChiTietThu/typings';
import { type KhoanChi } from '../KhoanChi/typings';
import { type MucChi } from '../MucChi/typings';

declare module BangLuong {
	export interface IDsDonVi {
		ten: string;
		tenDonVi: string;
		maDonVi: string;
		_id: string;
		soLuongNhanSu: number;
		trangThai: string;
		trangThaiDuyet: string;
		trangThaiDuyetDotHai: string;
		trangThaiDuyetLamThem: string;
		ghiChu: string;
		ghiChuLamThemGio: string;
		ghiChuLuongDotHai: string;
		thang: number;
		nam: number;
	}
	export interface IThongTinBangLuong {
		_id: string;
		ghiChu: string;
		nam: number;
		thang: number;
		duyetLanHai: Setting.IThongTinBuocQuyTrinhDetail[];
		duyetLanMot: Setting.IThongTinBuocQuyTrinhDetail[];
		quyTrinh: Setting.IRecordDataCauHinh[];
		chotBangLuong: boolean;
		createdAt: string;
		updatedAt: string;
		buocHienTai: number;
		trangThaiDuyet: string;
		buocHienTaiDotHai: number;
		trangThaiDuyetDotHai: string;
		quyenThaoTac: boolean;
		quyenThaoTacDotHai: boolean;
		quyenSua: boolean;
		quyenSuaDotHai: boolean;
		ssoId: string;
		hoTen: string;

		[k: string]: any;
	}
	export interface Record {
		_id: string;
		ssoId: string;
		maCanBo: string;
		hoTen: string;
		tenDonVi: string;
		idDonVi: string;
		nam: number;
		thang: number|any;
		soGioiLamThemBuoiDem: number;
		soGioiLamThemNgayCuoiTuan: number;
		soGioiLamThemNgayLe: number;
		soGioiLamThemNgayThuong: number;
		tongSoGioLamThemTrongThang: number;
		soCongHuongTheoThoiGian: number;
    soCongDiNuocNgoai: number;
		soCongNghiKhongLuong: number;
		soCongHuongBHXH: number;
		tienLuong: number;
		luongBaseThang: number;
		tienOT: number;
    tienPhuCapKhac: number;
		truyLinh: number;
		luongSauOt: number;
		chiTietLuong: IChiTietLuong[];
		trangThaiDuyet: string;
		createdAt: string;
		updatedAt: string;
		thucLinh: number;
		tienKhauTru: number;
		tongThuNhap: number;
		ngayNghiBu: number;
		luongNgayCongBase: number;
		luongGioCongBase: number;
		chiTietOt: IChiTietOt[];
		trangThai: string;
		trangThaiDuyetDotHai: string;
		trangThaiDuyetLamThem: string;
		[k: string]: any;
	}
	export interface IChiTietOt {
		loai: string;
		congThuc: string;
		soTien: number;
		id: number;
		dacBiet: boolean;
		gioLam: number;
	}
	export interface IChiTietLuong {
		tenPhuCapLuong: string; //'Lương ngạch bậc/Hợp đồng';
		congThuc: string; //'Hệ số lương * Lương cơ sở * ngày công thực tế/ngày công base';
		heSo: number;
		tyLe: number;
		soThuTu: number;
		tongTien: number;
		dacBiet: boolean; //true;
		khauTru: boolean; //true;
	}
	export interface PhanQuyen {
		quyenDuyetLuong: boolean;
		idDonVi: string;
		tenDonVi: string;
		isGiamDoc: boolean;
	}
}
