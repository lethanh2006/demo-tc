import type {
	ELoaiXuatHoaDonDienTu,
	ETrangThaiHoaDonDienTu,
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
		name: string;
		idDotThu: string;
		dotThu?: DotThu.IRecord;
		paymentType: ETransactionPaymentType;
		status: ETransactionStatus;
		identityCode: string;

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
		bankName?: string;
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

	export interface IThongTinHoaDon {
		loaiXuatHoaDon: ELoaiXuatHoaDonDienTu;
		ngayDoiSoat: string;
		maHoaDon: string;
		thanhCong: boolean;
		refId: string;
		xml: string;
		transactionID: string;
		hoTen: string;
		khoanThu: string;
		trangThaiHoaDon: ETrangThaiHoaDonDienTu;
		thoiGian: Date;
		tongTien: number;
		dataJson: TDataJson;
		soHoaDon: string;
	}

	export type TDataJson = {
		InvNo: string;
		RefID: string;
		UserID: string;
		InvDate: string;
		VATRate: number;
		IsImport: boolean;
		CompanyID: string;
		InvSeries: string;
		SortOrder: number;
		SendNumber: number;
		SourceType: number;
		ContactName: string;
		CreatedDate: string;
		InvoiceType: number;
		TotalAmount: number;
		CurrencyCode: string;
		ModifiedDate: string;
		ReceiverName: string;
		InvTemplateNo: string;
		IsMoreVATRate: boolean;
		PaymentMethod: string;
		PaymentStatus: number;
		PublishStatus: number;
		ReceiverEmail: string;
		TotalAmountOC: number;
		EInvoiceStatus: number;
		InvoiceDetails: TInvoiceDetails[];
		OriginalInvoiceDetail: TOriginalInvoiceDetail[];
		IsTaxReduction: boolean;
		OrgInvoiceType: number;
		ReceiverMobile: string;
		SendToTaxStatus: number;
		TotalSaleAmount: number;
		IsInvoiceDeleted: boolean;
		IsInvoiceSummary: boolean;
		TotalVATAmountOC: number;
		AccountObjectCode: string;
		AccountObjectName: string;
		InvoiceTemplateID: string;
		IsInvoiceDiscount: boolean;
		SendInvoiceStatus: number;
		TotalSaleAmountOC: number;
		ErrorInvoiceStatus: number;
		IsInvoiceReceipted: boolean;
		OrganizationUnitID: string;
		AccountObjectAddress: string;
		InvoiceSummaryStatus: number;
		IsInheritFromOldTemplate: boolean;
	};

	export type TInvoiceDetails = {
		Amount: number;
		AmountOC: number;
		Quantity: number;
		UnitName: string;
		UnitPrice: number;
		Description: string;
		SortOrderView: number;
	};

	export interface IThongKeHoaDonDienTu {
		soLuongChoPhatHanh: number;
		soLuongDaChot: number;
		soLuongDaPhatHanh: number;
		soLuongDaXuatNhap: number;
		soLuongHuyPhatHanh: number;
		tongSo: number;
	}

	export type TOriginalInvoiceDetail = {
		Amount: number;
		AmountOC: number;
		AmountWithoutVAT: number;
		AmountWithoutVATOC: number;
		DiscountAmount: number;
		DiscountAmountOC: number;
		DiscountRate: number;
		ItemCode: string;
		ItemName: string;
		ItemType: number;
		Quantity: number;
		SortOrder: number;
		UnitName: string;
		UnitPrice: string;
		VATAmount: number;
		VATAmountOC: number;
		VATRateName: string;
	};
}
