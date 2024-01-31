import type { HocPhan } from '../HocPhan/typing';

declare module LopHocPhan {
	export interface IRecord {
		_id: string;
		ten: string;
		tenCha?: string;
		// maLop: string;
		// maLopCha?: string;
		maHocKy: string;
		hocKy?: HocKy.IRecord;
		maHocPhan: string;
		hocPhan?: HocPhan.IRecord;
		siSoToiDa: number;
		siSo?: number; // Sĩ số hiện tại
		loai: ELoaiLopHocPhan;
		soThuTuLop?: number;
		soThuTuNhom?: number;
		moodleShortname?: string | null;
		// trangThaiDuyetGiangDay?: ETrangThaiDuyetGiangDay;
		// hinhThucGiangDay?: EHinhThucGiangDay;

		parent?: IRecord;
		children?: IRecord[];
		// cauHinhTkb?: TCauHinhGiaiDoan[];
		// maHoaLichHoc?: TMaHoaLichHoc[];
		// thoiKhoaBieuList?: ThoiKhoaBieu.IRecord[];
	}
}
