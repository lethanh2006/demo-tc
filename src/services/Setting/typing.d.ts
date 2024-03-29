declare module Setting {
	export interface IRecord {
		[k: string]: any;
	}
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
}
