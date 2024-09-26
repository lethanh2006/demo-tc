import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import type { NganhDaoTao } from '@/services/DaoTao/Nganh/typing';
import type { EMaTrangThaiThanhToan } from '../../constant';
import type { DotThu } from '../DotThu/typings';
import type { KhoanThu } from '../KhoanThu/typings';

declare module HoaDon {
	export interface IRecord extends IKhachHang {
		_id: string;
		identityCode: string;
		ma?: string;
		name?: string;

		callBackUrl?: string;
		status: EMaTrangThaiThanhToan;
		soTienThue: number;
		idDotThu: string;
		dotThu?: DotThu.IRecord;
		metadata?: Record;
		moTa?: string;
		ghiChu?: string;

		ngayHetHanThanhToan: string;
		urlBienLai?: string;
		maBienLai?: string;
		billItems?: IBillItem[];

		xuatKhoanThuCanXuatHoaDon?: boolean;

		// FAKE trong khi tất toán hóa đơn
		wallet?: number;
	}

	interface IKhachHang {
		userSsoId: string;
		userFullname: string;
		userCode: string;
		userAddress: string;
		userEmail: string;
		userDOB: string;
		userPhone: string;
		userLopHanhChinh: string;
		userMaKhoaSinhVien: string;
		userMaNganh: string;
		userMetadata?: Record;
	}

	export interface IBillItem {
		_id: string;
		billIdentityCode?: string;
		// maNguonThu: string;
		ten: string;
		tamThu?: boolean;

		//Khoản thu
		maKhoanThu: string;
		tenKhoanThu: string;

		//Mức thu
		maMucThu: string;
		unitAmount: number;
		unitLabel: string;
		quantity: number;
		heSo: number;

		amountDue: number;
		amountDiscount: number;
		amountPaid: number;
		amountRemaining: number;

		listUserUuDai?: Partial<UuDaiThanhToan.IUuDaiUser>[];
		status: EMaTrangThaiThanhToan;

		ghiChu?: string;
		createdAt?: string;
	}

	export interface TThongKeThu {
		maKhoanThu: string;
		khoanThu: KhoanThu.IRecord;
		totalAmountDue: number;
		totalAmountPaid: number;
		totalAmountRemaining: number;
		totalAmountDiscount: number;
	}

	export interface TKhoaNganhDotThu {
		maKhoaSinhVien: string;
		tenKhoaSinhVien: string;
		maNganh: string;
		tenNganh: string;

		soTienPhaiThu: number;
		soTienDaThu: number;
		soTienConLai: number;
		soTienKhuyenMai: number;
	}

	export type TCondition = Partial<Pick<HoaDon.IRecord, 'idDotThu' | 'userMaKhoaSinhVien' | 'userMaNganh'>>;

	export type TPostUuDaiHoaDon = { userUuDaiIds: string[]; identityCode: string };
}
