import type { HinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import type { KhoanThu } from '../KhoanThu/typings';
import type { MucThu } from '../MucThu/typings';

declare module DotThu {
	export interface IRecord {
		_id: string;
		maHocKy: string;
		tenDot: string; // 'string';
		thoiGianBatDau?: string | null; // '2023-03-02T08:12:50.994Z';
		thoiGianKetThuc?: string | null; //'2023-03-02T08:12:50.994Z';

		danhSachMaNguonThu: string[];
		danhSachMaKhoanThu: string[];
		danhSachMaMucThu: string[];
		danhSachNguonThu?: NguonThu.IRecord[];
		danhSachKhoanThu?: KhoanThu.IRecord[]; // {};
		danhSachMucThu?: MucThu.IRecord[]; // [{}];

		uuDaiList?: Partial<IUuDaiDot>[];
		nguonThuDotThuList?: IUuDaiDot[];

		kichHoat: boolean; // true;
		suDungVi: boolean;
		metadata?: Record<string, any>;

		kenhThanhToanId?: string;
		kenhThanhToan?: HinhThucThanhToan.IRecord;
		dataPartitionCode: string;
	}

	export interface IUuDaiDot {
		_id: string;
		idDotThu: string;
		dotThu?: IRecord;
		maUuDai: string;
		uuDai?: UuDaiThanhToan.IRecord;
	}
}
