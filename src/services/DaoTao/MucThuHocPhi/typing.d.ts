import type { NganhDaoTao } from '@/services/DanhMucHeThong/Nganh/typings';
import type { NamHoc } from '@/services/NamHoc/NamHoc/typings';
import type { MucThuTaiChinh } from '@/services/TaiChinh/MucThu/typing';
import type { ECurrency } from '@/services/TaiChinh/constant';

declare module MucThuHocPhi {
	export interface IRecord {
		_id: string;
		// ten: string;
		// maKhoaNganh: string;
		// khoaNganh?: KhoaNganh.IRecord;
		maNamHoc: string;
		namHoc?: NamHoc.IRecord;

		maKhoaSinhVien: string;
		khoaSinhVien?: KhoaSinhVien.IRecord;
		maNganh: string;
		nganh?: NganhDaoTao.IRecordCoSo;

		maMucThuCoBan: string;
		mucThuCoBan?: MucThuTaiChinh.IRecord;
		// Giống bên tài chính
		currency: ECurrency;
		unitAmount: number;

		// heSoNhuCau: number;
		heSoTienTrinh: number;
		heSoHocLai: number;
		// heSoHocVuot: number;
		heSoHocCaiThien: number;
		// heSoChuaTheoTienTrinh: number;
		// heSoNgoaiChuongTrinh: number;

		// Interface gửi đi
		danhSachMaNganh?: string[];
		danhSachMaKhoa?: string[];
	}
}
