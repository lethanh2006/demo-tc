import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import type {
	ELoaiXuatHoaDonDienTu,
	EMaTrangThaiThanhToan,
	ETrangThaiHoaDonDienTu,
	ETrangThaiXuLyHoaDonDienTu,
} from '../../constant';
import type { DotThu } from '../DotThu/typings';
import type { KhoanThu } from '../KhoanThu/typings';

declare module HoaDon {
	export interface IRecord extends IKhachHang, IXuatHoaDon {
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
		finishedAt?: string;

		ngayHetHanThanhToan: string;
		urlBienLai?: string;
		maBienLai?: string;
		billItems?: IBillItem[];

		// FAKE trong khi tất toán hóa đơn
		wallet?: number;
		ngayHienTai?: string;
		ngayDoiSoat?: string;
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

	interface IXuatHoaDon {
		soTienChenhLech?: number;
		thongTinHoaDon?: IHoaDonDienTu[];
		ssoIdNguoiXuat?: string;
		hoTenNguoiXuat?: string;
		ngayXuat?: string;

		// daXuLy?: boolean;
		// phatHanh?: boolean;

		trangThaiXuLy?: ETrangThaiXuLyHoaDonDienTu;
		choPhepXuatTrucTiep?: boolean;
		choPhepXuatNhap?: boolean;
		huyXuat?: boolean;

		soTienXuatHoaDonNhap?: number;
		soTienXuatHoaDonTrucTiep?: number;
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

	export type TCondition = Partial<
		Pick<HoaDon.IRecord, 'idDotThu' | 'userMaKhoaSinhVien' | 'userMaNganh' | 'dataPartitionCode'>
	>;

	export type TPostUuDaiHoaDon = { userUuDaiIds: string[]; identityCode: string };

	export interface IHoaDonDienTu {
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
		dataJson: TInvoiceMisa;
		soHoaDon: string;
	}

	export type TInvoiceMisa = {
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
		tongBill: number;
		tongDaPhatHanh: number;
		tongTienChenhLech: number;

		tongTienXuatHoaDonNhap: number;
		tongTienXuatHoaDonTrucTiep: number;

		tongTienHoaDonNhapDaXuat: number;
		tongTienHoaDonTrucTiepDaXuat: number;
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
		VATRate: number;
		VATRateName: string;
	};
}
