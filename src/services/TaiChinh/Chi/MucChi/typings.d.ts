import type { ECurrency } from '../../constant';
import type { KhoanChi } from '../KhoanChi/typings';

declare module MucChi {
	export interface Record {
		// _id: string;
		// donViTienTe: string; //'string';
		// donGia: number; // 0;
		// ten: string; //'string';
		// ma: string; //'string';
		// // nguonChi: NguonChi.IRecord;
		// khoanChiId: string;
		// khoanChi: KhoanChi.IRecord; // {};
		// kichHoat: boolean; // true;
		// loc: {
		// 	[EMaDoiTuongApDung | EMaDoiTuongApDungCanBo]: any;
		// };
		// metadata: any; // {};

		_id: string;
		ma: string;
		donViTienTe: ECurrency;
		donGia: 0;
		ten: string;
		maKhoanChi: string;
		khoanChi: KhoanChi;
		kichHoat: boolean;
		metadata: any; // {};
		coSoDaoTao: string;
		namHoc: string;
		hinhThucDaoTao: string;
		nienKhoa: string;
		khoa: string;
		nganh: string;
	}
}
