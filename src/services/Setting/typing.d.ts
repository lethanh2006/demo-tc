declare module Setting {
	export interface IRecord extends Record<string, any> {}

	export interface IRecordDataCauHinh {
		buoc: number;
		idDonVi: string;
		tenDonVi: string;
		yeuCauTruongDonVi: boolean;
		id: string;
	}

	export interface IThongTinBuocQuyTrinhDetail extends IRecordDataCauHinh {
		ssoId: string;
		nguoiDuyet: string;
		thoiGianDuyet: string;
		ghiChu: string;
		trangThaiDuyet: string;
	}

	export interface IThongTinThanhToan {
		/** Mã ngân hàng sử dụng để tạo VietQR */
		maNganHang: string;

		/** Tiền tố tài khoản ngân hàng: STK có dạng: {tiền tố}{mã giao dịch} */
		tienToTaiKhoan: string;

		/** Link file hướng dẫn thanh toán (nếu có) */
		urlHuongDanThanhToan?: string;
	}
}
