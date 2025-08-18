import type {
	ETransactionPaymentType,
	ETransactionSourceType,
	ETransactionStatus,
	ETransactionType,
} from '../../constant';
import type { DotThu } from '../DotThu/typings';
import type { HoaDon } from '../HoaDon/typing';

declare module GiaoDich {
	export interface IRecord extends IKhachHang, IChuyenVien {
		_id: string;
		billIdentityCode: string;
		bill?: HoaDon.IRecord;
		name: string;
		idDotThu: string;
		dotThu?: DotThu.IRecord;
		paymentType: ETransactionPaymentType;
		status: ETransactionStatus;
		identityCode: string;
		/** Mã thanh toán ngân hàng SHB, dùng cho UFM */
		externalIdentityCode?: string;

		fromAccount: ETransactionSourceType;
		toAccount: ETransactionSourceType;
		amount: number;
		type: ETransactionType;
		isManual: boolean;

		transactionId: string;
		transactionDate: string;
		requestId: string;
		requestData: Record;
		responseData: Record;

		isDoiSoat?: boolean;
		huyXuatHD?: boolean;
		hoanThanhXuatHD?: boolean;
		hoanThanhXuatNhapHD?: boolean;
		choPhepXuatTrucTiep?: boolean;
		ngayDoiSoat?: string;
		thongTinHoaDon?: IThongTinHoaDon[];
		ngayChotDoiSoat?: Date;

		ghiChu?: string;
		createdAt?: string;
		bankName?: string; // agribank | bidv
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
		paymentType: ETransactionPaymentType;
		topupAmount?: number;
		transactionDate?: Date;
	};

	export type TPayItem = Pick<IGiaoDichItem, 'billItemId' | 'amount'>;

	export type TThanhToanResponse = {
		giaoDichThanhToan: IRecord;
		giaoDichTopup: IRecord;
	};

	export interface IThongKeHinhThucThanhToan {
		paymentType: ETransactionPaymentType;
		tongThu: number;
	}

	export interface IThongKeGiaoDich {
		title: string;
		totalAmount: number;
	}

	export interface IThongKeNganHang {
		bank: string;
		totalAmount: number;
	}

	export type TMomoConfig = {
		userFeeMax: number;
		userFeePercent: number;
	};

	export type TMomoResponse = TMomoConfig & {
		payUrl: string;
		deeplink: string;
		qrCodeUrl: string;
		deeplinkMiniApp: string;
		userFee: number;
	};

	export type TSetting = {
		_id?: string;
		tienToTaiKhoan?: string;
		maNganHang?: string;
		urlHuongDanThanhToan?: string;
	};

	export type TAdminPayBill = Pick<IRecord, 'identityCode' | 'amount' | 'ghiChu' | 'bankName' | 'transactionDate'>;
}
