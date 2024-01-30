import type { EDinhKy, EMaDoiTuongApDung, EMaTrangThaiThanhToan, ETrangThaiChiTietThuKhac } from '../../constant';
import { type DotThu } from '../DotThu/typings';
import { type KhoanThu } from '../KhoanThu/typings';
import { type MucThu } from '../MucThu/typings';

declare module ChiTietThu {
	export interface Record {
		_id: string;
		code: string;
		items: IThongTinSanPham[];
		customerId: string;
		customerInfo: IThongTinKhachHang;
		moTa: string; // 'string';
		status: EMaTrangThaiThanhToan; // 'open';
		paidHistory: IThongTinGiaoDich[];
		amountDue: number; // 0;
		amountPaid: number; // 0;
		amountRemaining: number; // 0;
		amountRefund: number; // 0;
		dotThuId: string;
		dotThu?: DotThu.IRecord;
		productId: string;
		product?: KhoanThu.IRecord;
		metadata?: any;
		identityCode: string;
	}

	export interface IThongTinKhachHang {
		customerId: string; // 'string';
		name: string; // 'string';
		hoTen: string; // 'string';
		cmtCccd: string; // 'string';
		email: string; //'string';
		address: string; // 'string';
		soDienThoai?: string; // 'string';
		dob?: string; // '2000-12-31';
	}

	export interface IThongTinSanPham {
		stt?: number;
		nguonThu: NguonThu.IRecord; // 'string';
		productId: string;
		productCode?: string;
		productName?: string;
		product: KhoanThu.IRecord; // 'string';
		priceId: string;
		price?: MucThu.IRecord; // 'string';
		quantity: number; // 0;
		unitAmount: number; // 0;
		unitLabel?: string;
		amountDue?: number; // 0;
		amountPaid?: number; // 0;
		amountRemaining?: number; // 0;
		layTuMucThu: boolean; // true;
	}

	export interface IThongTinGiaoDich {
		transactionId: string; // 'string';
		requestId: string;
		type: 'editPaid' | 'pay' | 'refund'; // 'editPaid';
		paymentType?: 'bank' | 'manual'; // 'bank';
		amountPaid: number; //0;
		soTienDaTra: number;
		nguoiThucHien: {
			userId: string; // 'string';
			username: string;
			hoTen: string; // 'string';
			thongTin?: any; // {};
		};
		transactionDate: string; // '2023-03-09T04:23:27.168Z';
	}

	export interface IDataImport {
		danhSachChiTietThu: Record[];
		danhSachLoi: {
			dong: number;
			loi: string[];
		}[];
		success: boolean;
	}
}
