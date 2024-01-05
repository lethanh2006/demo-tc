import type { ETransactionPaymentType, ETransactionSourceType, ETransactionStatus } from '../../constant';
import type { DotThu } from '../DotThu/typings';
import type { HoaDon } from '../HoaDon/typing';

declare module GiaoDich {
	export interface IRecord extends IKhachHang, IChuyenVien {
		_id: string;
		billIdentityCode: string;
		name: string;
		idDotThu: string;
		dotThu?: DotThu.Record;
		paymentType: ETransactionPaymentType;
		status: ETransactionStatus;
		identityCode: string;

		fromAccount: ETransactionSourceType;
		toAccount: ETransactionSourceType;
		amount: number;

		transactionId: string;
		transactionDate: string;
		requestId: string;
		requestData: Record;
		responseData: Record;

		createdAt?: string;
	}

	interface IKhachHang {
		userSsoId: string;
		userFullname: string;
		userCode: string;
		userAddress: string;
		userEmail: string;
		userDOB: string;
		userPhone: string;
		userMetadata?: Record;
	}

	interface IChuyenVien {
		manualUserSsoId: string;
		manualUserFullname: string;
		manualUserCode: string;
		manualUserAddress: string;
		manualUserEmail: string;
		manualUserDOB: string;
		manualUserPhone: string;
		manualUserMetadata: Record;
	}

	export interface IGiaoDichItem {
		_id: string;
		transactionIdentityCode: string;
		transaction?: IRecord;

		billItemId: string;
		billItem?: HoaDon.IBillItem;

		amount: number;
	}

	export type TChuyenVienThanhToan = {
		billIdentityCode: string;
		transactionBillItems: TPayItem[];
		amount?: number;
		transactionDate: Date;
		// userUuDaiTransactionList?: { idUserUuDai: string }[];
	};

	export type TPayItem = Pick<IGiaoDichItem, 'billItemId' | 'amount'>;

	export interface IThongKeHinhThucThanhToan {
		paymentType: ETransactionPaymentType;
		tongThu: number;
	}

	export interface IThongKeGiaoDich {
		title: string;
		totalAmount: number;
	}
}
