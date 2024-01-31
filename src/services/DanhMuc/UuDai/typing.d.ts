import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';

declare module UuDaiThanhToan {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		moTa?: string;

		maKhoanThuApDung: string;
		khoanThuApDung?: KhoanThu.IRecord;
		phanTramUuDai: number;

		thoiGianBatDau: Date;
		thoiGianKetThuc: Date;
		active: boolean;

		tuDong: boolean;
		mucPhiApDung: number;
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

	export interface IUuDaiUserBill {
		_id: string;
		idUserUuDai: string;
		userUuDai?: IUuDaiUser;

		billIdentityCode: string;
		bill?: HoaDon.IRecord;

		createdAt?: string;
	}
}
