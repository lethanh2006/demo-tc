import type { TransactionPaymentType, TransactionSourceType, TransactionStatus } from '../../constant';

declare module GiaoDich {
	export interface IRecord extends IKhacHang {
		_id: string;
		paymentType: TransactionPaymentType;
		status: TransactionStatus;
		identityCode: string;
		fromAccount: TransactionSourceType;
		toAccount: TransactionSourceType;
		transactionId: string;
		transactionDate: string;
		requestId: string;
		requestData: Record;
		responseData: Record;
		amount: number;
		payerSsoId: string;
		payerFullname: string;
		payerCode: string;
		payerAddress: string;
		payerEmail: string;
		payerDOB: string;
		payerPhone: string;
		payerMetadata: Record;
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

	export interface TChuyenVienThanhToan {
		billIdentityCode: string;
		billItems: [
			{
				billItemId: string;
				amount: number;
			},
		];
		wallet: boolean;
		thoiGianThanhToan: Date;
	}
}
