import type { ECurrency, EMaDoiTuongApDung } from '../../constant';
import type { KhoanThu } from '../KhoanThu/typings';

declare module MucThu {
	export interface Record {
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
		metaData?: any;
		mucThu?: number[];

		loc: {
			[EMaDoiTuongApDung]: any;
		};
		thang?: number;
		quy?: number;
		nam?: number;
		hocKy?: string;
		namHoc?: string;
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
