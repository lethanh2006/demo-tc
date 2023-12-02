import type { ECurrency, EMaDoiTuongApDung } from '../../constant';
import type { KhoanThu } from '../KhoanThu/typings';

declare module MucThu {
	export interface Record extends Partial<Record<EMaDoiTuongApDung>, string>, Partial<Record<EMaDinhKy>, string> {
		_id: string;
		currency: ECurrency;
		unitAmount: number; // 0;
		ma: string;
		name: string; //'string';
		vietTat?: string;
		maKhoanThu: string;
		khoanThu: KhoanThu.Record;
		active: boolean; // true;
		moTa?: string;
		namHoc: string;
		metaData?: any;
		mucThu?: number[];

		donViHanhChinh?: string;
		vaiTro?: string;
		hocHam?: string;
		hocVi?: string;
	}

	export interface IDataImport {
		dataInsert: Record[];
		danhSachLoi: {
			dong: number;
			loi: string[];
		}[];
		success: boolean;
	}
}
