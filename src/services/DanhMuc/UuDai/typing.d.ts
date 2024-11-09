import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';

declare module UuDaiThanhToan {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		moTa?: string;
		maNamHoc: string;

		maKhoanThuApDung: string;
		khoanThuApDung?: KhoanThu.IRecord;
		phanTramUuDai: number;

		// tuDong: boolean;
		// mucPhiApDung: number;
		active: boolean;
	}

	export interface IUuDaiUser {
		_id: string;
		maUuDai: string;
		uuDai?: IRecord;

		userSsoId: string;
		userCode: string;
		userFullname: string;

		tongTienUuDai: number;
		soLanApDungToiDa: number;

		idDotThuTruocHocPhi?: string;
		daSuDung: boolean;
		thoiGianSuDung?: string;
		transactionId?: string;
		idDotThu?: string;
		dotThu?: DotThu.IRecord;

		createdAt?: string;
	}

	export interface IUuDaiUserBill {
		_id: string;
		idUserUuDai: string;
		userUuDai?: IUuDaiUser;

		billIdentityCode: string;
		bill?: HoaDon.IRecord;

		amount?: number;
		createdAt?: string;
	}

	export interface IUuDaiUserDotThu {
		_id: string;
		userCode: string;
		userFullname: string;
		userSsoId: string;
		maUuDai: string;
		uuDai?: IRecord;
		idDotThu: string;
		dotThu?: DotThu.IRecord;

		idUserUuDai: string;
		userUuDai: IUuDaiUser;
		idUuDaiDotThu: string;
		uuDaiDotThu?: DotThu.IUuDaiDot;
		uUB?: IUuDaiUserBill[];
	}
}
