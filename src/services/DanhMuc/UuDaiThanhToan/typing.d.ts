import type { SinhVien } from '@/services/DaoTao/SinhVien/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';

declare module UuDaiThanhToan {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		moTa?: string;

		maKhoanThuApDung: string;
		khoanThuApDung?: KhoanThu.Record;
		mucPhiApDung: number;
		phanTramUuDai: number;

		thoiGianBatDau: Date;
		thoiGianKetThuc: Date;
		active: boolean;
		tuDong: boolean;
	}

	export interface IUuDaiUser {
		_id: string;
		maUuDai: string;
		uuDai?: IRecord;

		userSsoId: string;
		userCode: string;
		userFullname: string;

		daSuDung: boolean;
		idDotThu?: string;
		idTransaction?: string;
		thoiGianSuDung?: string;

		createdAt?: string;
	}
}
