import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
declare module LoaiPhuCap {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		soThuTu: number;
		moTa: string;
		heSoPhanTramHuong: number;
		suDung: boolean;
		coMucPhuCap: boolean;
		hinhThucHuong?: EHinhThucHuong;
		phuCapBHXH: boolean;
		thoiGianLenPhuCap?: number;
		isChinhSua?: boolean;
	}
}
