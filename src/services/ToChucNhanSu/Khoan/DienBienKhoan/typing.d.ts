import { type LoaiPhuCap } from '@/services/DanhMuc/LoaiPhuCap/typing';
import {Loaikhoan} from "@/services/DanhMuc/Khoan/typing";

declare module DienBienKhoan {
	export interface IRecord {
    _id: string;
    change?: boolean | Record<string, any> | null;
		thongTinNhanSuId: string;
		idGoc: string;
		ssoId: string;
		loaiKhoanId: string;
    loaiKhoan?: Loaikhoan.IRecord;
		mucKhoanId: string|null;
    mucKhoan?: Loaikhoan.IRecordMucKhoan | null;
		mucHuong: number;
    heSo: number;
		tuNgay: string;
		denNgay: string;
    fileDinhKem: string | null;
		khoanTinhBHXH: boolean;
		daXetDuyet: boolean;
		isHoiDongXetDuyet: boolean;
		denNgayBackUp: string;
		idDotXetNangLuong: string;
	}
}
