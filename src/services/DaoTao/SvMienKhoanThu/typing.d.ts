import type { SinhVien } from '../SinhVien/typing';

declare module SvMienKhoanThu {
	export interface IRecord {
		_id: string;
		sinhVienSsoId: string;
		sinhVien?: Pick<SinhVien.IRecord, 'ma' | 'ten'>;
		maHocKy: string;
		hocKy?: Pick<HocKy.IRecord, 'ma' | 'ten'>;
		dsMaKhoanThu: string[];

		ghiChu?: string;
	}
}
