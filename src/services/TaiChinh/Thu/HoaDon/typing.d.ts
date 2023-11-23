import type { EMaTrangThaiThanhToan } from '../../constant';
import type { DotThu } from '../DotThu/typings';
import type { KhoanThu } from '../KhoanThu/typings';
import type { MucThu } from '../MucThu/typings';

declare module HoaDon {
	export interface IRecord extends IKhacHang {
		_id: string;
		identityCode: string;
		ma?: string;

		callBackUrl?: string;
		status: EMaTrangThaiThanhToan;
		soTienThue: number;
		idDotThu: string;
		dotThu?: DotThu.Record;
		metadata?: Record;
		moTa?: string;

		ngayHetHanThanhToan: string;
		urlBienLai?: string;
		maBienLai?: string;
		billItems?: IBillItem[];
	}

	interface IKhacHang {
		userSsoId: string;
		userFullname: string;
		userCode: string;
		userAddress: string;
		userEmail: string;
		userDOB: string;
		userPhone: string;
		userMetadata?: Record;
	}

	export interface IBillItem {
		_id: string;
		billIdentityCode: string;
		bill?: IRecord;
		maNguonThu: string;
		nguonThu?: NguonThu.Record;

		// Khoản thu
		productId: string;
		productName: string;
		productCode: string;
		product?: KhoanThu.Record;

		// Mức thu
		layTuMucThu: boolean;
		priceId: string;
		price?: MucThu.Record;

		unitAmount: number;
		unitLabel: string;
		quantity: number;
		amountDue: number;
		amountPaid: number;
		amountRemaining: number;
		amountRefund: number;
		status: EMaTrangThaiThanhToan;
	}
}
