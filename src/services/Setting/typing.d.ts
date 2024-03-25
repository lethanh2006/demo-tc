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
}
