import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';

declare module DMBangLuong {
	export interface ICongThuc {
		soThuTu: number | null;
		tenPhuCap: string | null;
		maDanhMuc: string | null;
		tenPhuCap: string | null;
		loai: string | null;
		loaiToanTu: string | null;
		loaiGiaTri: string | null;
		giaTri: number | null;
	}
	export interface IRecord {
		tenPhuCap: string;
		loaiPhuCapId: string;
    tenLoaiPhuCap: string;
		ma: string;
		soThuTu: number;
		moTa: string;
		heSo: number;
		tyLe: string;
		active: boolean;
    khauTru: boolean;
		_id: string;
		congThuc: ICongThuc[];

		createdAt: string;
		updatedAt: string;
	}
}
