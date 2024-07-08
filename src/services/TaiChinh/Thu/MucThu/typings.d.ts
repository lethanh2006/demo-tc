import type { ECurrency, EMaDoiTuongApDung } from '../../constant';
import type { KhoanThu } from '../KhoanThu/typings';

declare module MucThu {
	export interface IRecord extends Partial<IRecord<EMaDoiTuongApDung>, string>, Partial<IRecord<EMaDinhKy>, string> {
		_id: string;
		currency: ECurrency;
		unitAmount: number; // 0;
		ma: string;
		name: string; //'string';
		vietTat?: string;
		maKhoanThu: string;
		khoanThu: KhoanThu.IRecord;
		active: boolean; // true;
		moTa?: string;
		namHoc: string;
		metaData?: any;
		mucThu?: number;

		// donViHanhChinh?: string;
		// vaiTro?: string;
		// hocHam?: string;
		// hocVi?: string;
	}

	export interface IDataImport {
		dataInsert: IRecord[];
		danhSachLoi: {
			dong: number;
			loi: string[];
		}[];
		success: boolean;
	}
}
