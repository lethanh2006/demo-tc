import type { EDinhKy, ELoaiXuatHoaDon, EMaDoiTuongApDung, EMaLoaiTinhThueKhoanThu } from '../../constant';

declare module KhoanThu {
	export interface IRecord {
		_id: string;
		ma: string;
		name: string;
		thuocTinhLoc: EMaDoiTuongApDung[];
		maNguonThu: string;
		nguonThuChiTiet?: NguonThu.IRecord;
		dinhKy?: EDinhKy | null;
		thuTheoDot: boolean;

		loaiTinhThue: EMaLoaiTinhThueKhoanThu;
		mucThue?: number;
		unitLabel?: string;
		xuatHoaDon: ELoaiXuatHoaDon;
		active: boolean;
		metaData: any;
	}

	export interface IDataImport {
		danhSachKhoanThu: IRecord[];
		errors: {
			STT: number;
			msg: string;
		}[];
		success: boolean;
	}
}
