import type { ToChucNhanSu } from '@/services/ToChucNhanSu/typing';

declare module HocPhan {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		tenTiengAnh?: string;
		maLoaiHocPhan: string;
		loaiHocPhan?: ILoaiHocPhan;
		soTinChi: number;
		maTrinhDoDaoTao: string;
		trinhDoDaoTao?: TrinhDoDaoTao.IRecordCoSo;
		maDonVi: string;
		donVi?: ToChucNhanSu.IDonVi;
		active: boolean;
		// deCuongHienTaiId?: string;
		// deCuongHienTai?: Partial<IDeCuongHocPhan>;

		createdAt?: string;
		updatedAt?: string;
	}
}
