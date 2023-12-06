import type { ETransactionPaymentType, ETransactionSourceType, ETransactionStatus } from '../../constant';

declare module GiaoDich {
	export interface IRecord extends IKhacHang, IThongTinNganHang {
		_id: string;
		paymentType: ETransactionPaymentType;
		status: ETransactionStatus;
		identityCode: string;
		fromAccount: ETransactionSourceType;
		toAccount: ETransactionSourceType;
		transactionId: string;
		transactionDate: string;
		requestId: string;
		requestData: Record;
		responseData: Record;
		amount: number;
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

	interface IThongTinNganHang {
		payerSsoId: string;
		payerFullname: string;
		payerCode: string;
		payerAddress: string;
		payerEmail: string;
		payerDOB: string;
		payerPhone: string;
		payerMetadata: Record;
	}

	export interface TChuyenVienThanhToan {
		billIdentityCode: string;
		billItems: IChuyenVienBillItems[];
		wallet: boolean;
		thoiGianThanhToan: Date;
	}

	export interface IChuyenVienBillItems {
		billItemId: string;
		amount: number;
	}
}
