import type {
	EDoiTuongKinhPhi,
	ELoaiPhongBan,
	ETrangThaiDieuPhoiPhongTaiChinh,
	ETrangThaiKeHoachHoatDong,
	EYKienDuToanKinhPhi,
} from './constants';

declare module KeHoachNam {
	export interface IRecord {
		_id: string;
		idDotXayDungKeHoachNam: string;
		dotXayDungKeHoachNam: IDotKeHoachNam;
		lanhDaoDuyet: ETrangThaiLanhDaoDuyetKHN;
		phongKeToanDuyet: ETrangThaiPhongTaiChinhKHN;
		maHoatDong: string;
		thuTuHoatDong: number;
		noiDung: string;
		maLinhVucChung: string;
		linhVucChung: LinhVuc.IRecord;
		maLinhVucChiTiet: string;
		linhVucChiTiet: LinhVuc.IRecord;
		nam: number;
		tuThang: string;
		denThang: string;
		thoiGianHoanThanhStr: string;
		donViDauMoi: TDonVi;
		donViPhoiHop: TDonViPhoiHop[];
		donViPhoiHopKhac: string;
		yeuCauNguonKinhPhi: boolean;
		maNguonKinhPhi: string[];
		nguonKinhPhi: NguonKinhPhi.IRecord[];
		url: string;
		danhSachYeuCau: IYeuCauKeHoachNam[];
		danhSachKeHoachHoatDong: IKeHoachHoatDong[];
		keHoachNamPhongBan: boolean;
		thongTinChuyenVienDuyet: {
			ssoId: string;
			hoTen: string;
			maCanBo: string;
			thoiGianDuyet: Date;
		};

		thongTinLanhDaoDuyet: {
			canBoSsoId: string;
			maCanBo: string;
			tenCanBo: string;
		};
		thongTinNguoiTao: {
			nhanSuSsoId: string;
			ten: string;
			maCanBo: string;
			maDonVi: string;
			tenDonVi: string;
			idDonVi: string;
		};
		thongTinLanhDaoDonViDuyet: {
			nhanSuSsoId: string;
			ten: string;
			maCanBo: string;
			maDonVi: string;
			tenDonVi: string;
		};
		thongTinPhongTaiChinhDuyet: {
			canBoSsoId: string;
			maCanBo: string;
			tenCanBo: string;
		};

		ghiChu: string;
		kinhPhiDuKien: number;
	}

	export interface IYeuCauKeHoachNam {
		_id: string;
		noiDung: string;
		idKeHoachNam: string;
		keHoachNam: IRecord;
		doUuTien?: number;
	}

	export interface IYKienKeHoachNam {
		_id: string;
		maDonVi: string;
		idKeHoachNam: string;
		keHoachNam: string;
		tenDonVi: string;
		maCanBo: string;
		canBoSsoId: string;
		hoTenCanBo: string;
		noiDung: string;
		thoiGianGuiYKien: Date;
		loaiPhongBan: ELoaiPhongBan;
	}

	export interface IDotKeHoachNam {
		_id: string;
		ten: string;
		nam: number;
		tgBdDonViChoYKien: Date;
		tgKtDonViChoYKien: Date;
		soLuongKeHoachNam: number;
		banGiamDocDuyet: boolean;
	}

	export type TPostYeuCauKeHoachNam = {
		keHoachNam: IRecord;
		danhSachYeuCau: IYeuCauKeHoachNam[];
	};

	export type TDonVi = {
		maDonVi: string;
		tenDonVi: string;
	};

	export type TDonViPhoiHop = {
		index: number; // Fake

		maDonVi: string;
		tenDonVi: string;
		ghiChuDonViPhoiHop: string;
		xacNhan: boolean;
	};
	export interface IThongKeKeHoachNamTungNam {
		keHoachNam: number;
		keHoachNamCoKeHoachHoatDong: number;
		keHoachNamChuaCoKeHoachHoatDong: number;
		keHoachNamCoDuTruKinhPhi: number;
	}

	export interface IKeHoachHoatDong {
		_id: string;
		dotKeHoachNamId: string;
		keHoachNamId: string;
		keHoachNam?: IRecord;
		soKeHoachHoatDong: string;
		ten: string;
		noiDungGopY: string;
		mucTieuYeuCau: string;
		thoiGianDiaDiemThanhPhan: string;
		phanCongNhiemVu: string;
		thanhPhan: string;
		ghiChu: string;
		thongTinLanhDaoDuyet: TThongTinLanhDaoDuyet;
		thongTinYKienYeuCauChinhSua: IYKienKeHoachHoatDong[];
		lanhDaoDuyet: ETrangThaiKeHoachHoatDong;
		phongTaiChinhDuyet: ETrangThaiKeHoachHoatDong;

		danhSachCongViecCuThe: IToChucCongViec[];
		danhSachDuToanKinhPhi: IDuToanKinhPhi[];
		thongTinGhiChuDuToan: string[];

		doiTuongChi: EDoiTuongKinhPhi;
		thongTinNguoiTao: ThongTinNguoiTao;
		donViDauMoi: TDonVi;
		thongTinLanhDaoDonViDuyet: TThongTinLanhDaoDonViDuyet;
		thongTinPhanBoNguonKinhPhi: TPhanBoKinhPhi[];
		thongTinChuyenVienDuyet: TThongTinChuyenVienDuyet;
		trangThaiDieuPhoiPhongTaiChinh: ETrangThaiDieuPhoiPhongTaiChinh;
		tepDinhKem: string[] | null;
	}

	export type TPhanBoKinhPhi = {
		maNguonKinhPhi: string;
		tenNguonKinhPhi: string;
		kinhPhiPhanBo: number;
	};

	export type ThongTinNguoiTao = {
		maCanBo: string;
		maDonVi: string;
		nhanSuSsoId: string;
		ten: string;
		tenDonVi: string;
		_id: string;
	};

	export type TThongTinLanhDaoDonViDuyet = {
		nhanSuSsoId: string;
		ten: string;
		maCanBo: string;
		maDonVi: string;
		tenDonVi: string;
		chucVu: string;
	};

	export interface IYKienKeHoachHoatDong {
		_id: string;
		keHoachHoatDongId: string;
		noiDung: string;
		canBoSsoId: string;
		maCanBo: string;
		tenCanBo: string;
		maDonVi: string;
		tenDonVi: string;
		loaiPhongBan: ELoaiPhongBan;
		thoiGianChoYKien: Date;
	}

	export interface IToChucCongViec {
		_id: string;
		keHoachHoatDongNamId: string;
		ten: string;
		donViDauMoi: TDonVi;
		donViPhoiHop: TDonVi[];
		caNhanPhoiHop: TCaNhanPhoiHop[];
		caNhanPhuTrach: TCaNhanPhoiHop;
		thoiGianBatDau: string;
		thoiGianKetThuc: string;
		yeuCauCanDat: string;
		thongTinYeuCauCanDat: TThongTinYeuCauCanDat[];

		//fake data
		index: number;
	}

	export type TThongTinYeuCauCanDat = {
		_id: string;
		yeuCauCanDat: string;
		mucDoHoanThanh: ETrangThaiMucDoHoanThanh;
	};

	export interface IDuToanKinhPhi {
		_id: string;
		idThongTinChiKeHoachHoatDong: string | null;
		thongTinChiKeHoachHoatDong?: IDanhSachChi;
		soThuTu: number;
		keHoachHoatDongNamId: string;
		hoatDong: string | null;
		donViTinh: string;
		donViTinhKhac: string;
		soLuong: number;
		soLuongNguoi: number;
		soLuongNgay: number;
		soLuongKhac: number;
		dinhMuc: number;
		ghiChu: string;
		tienDoHoanThanh: string;
		tepDinhKem: string[] | null;
		chungTuYeuCau: string;
		info: string;

		//fake data
		index: number;
		idChi: string;
	}

	export type TThongTinChuyenVienDuyet = {
		ssoId: string;
		hoTen: string;
		maCanBo: string;
		thoiGianDuyet: Date;
		read: boolean;
	};

	export type TCaNhanPhoiHop = {
		nhanSuSsoId: string;
		ten: string;
		maCanBo: string;
	};

	export type TpostKeHoachHoatDong = {
		thongTinKeHoachNam: {
			keHoachNam: IRecord;
			danhSachYeuCau: IYeuCauKeHoachNam[];
		};
		keHoachNamPhongBan: boolean;
		keHoachHoatDongNam: IKeHoachHoatDong;
		danhSachCongViecCuThe: IToChucCongViec[];
		danhSachDuToanKinhPhi: IDuToanKinhPhi[];
	};

	export type TThongTinLanhDaoDuyet = {
		canBoSsoId: string;
		maCanBo: string;
		tenCanBo: string;
		chucVu: string;
	};

	export interface IYKienDuToanKinhPhi {
		_id: string;
		noiDung: string;
		thoiGianGopY: Date;
		tenNguoiChoGopY: string;
		ssoIdNguoiGopY: string;
		maCanBoNguoiGopY: string;
		duToanKinhPhiId: string;
		duToanKinhPhi: IDuToanKinhPhi;
		trangThai: EYKienDuToanKinhPhi;
	}

	export interface IThongKeTaiChinh {
		choDuyet: number;
		daDuyet: number;
		duThao: number;
		yeuCauChinhSua: number;
		danhSachLinhVuc: TThongKeLinhVucTaiChinh[];
		danhSachNguonKinhPhi: TThongKeNguonKinhPhi[];
		thongKeTheoDoiTuong: {
			chiCanBo: number;
			chiGiangVien: number;
			chiKhac: number;
			chiSinhVien: number;
		};
	}

	export type TThongKeLinhVucTaiChinh = {
		maLinhVuc: string;
		tenLinhVuc: string;
		tongTien: number;
	};

	export type TThongKeNguonKinhPhi = {
		ma: string;
		soTien: number;
		ten: string;
	};

	export interface IThongKeKeHoachHoatDong {
		chuaDieuPhoi: number;
		chuaDuyet: number;
		daDuyet: number;
		yeuCauChinhSua: number;
	}

	//Chi kế hoạch hoạt động
	export interface IChiKeHoachHoatDong {
		_id: string;
		tenKeHoach: string;
		danhSachChi: IDanhSachChi[];
	}

	export interface IDanhSachChi {
		_id: string;
		index: number;
		chiKeHoachHoatDongId: string;
		chiKeHoachHoatDong: IChiKeHoachHoatDong;
		mucChi: string;
		trinhDo: string;
		hinhThuc: string;
		tinhChat: string;
		doiTuong: string;
		donVi: string;
		dinhMuc: number;
		ghiChu: string;
	}
}
