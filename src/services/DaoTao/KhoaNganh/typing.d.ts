import type { NganhDaoTao } from '../Nganh/typing';

declare module KhoaNganh {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		maChuongTrinhDaoTao: string;
		// chuongTrinh?: ChuongTrinhDaoTao.IRecord;
		maKhoaSinhVien: string;
		khoaSinhVien: KhoaSinhVien.IRecord;
		maNganh: string;
		nganh: NganhDaoTao.IRecordCoSo;
		maLoaiKhoaNganh?: string;
		loaiKhoaNganh?: ILoai;

		namBatDau?: number;
		namKetThuc?: number;
		createdAt?: string;
		updatedAt?: string;
	}

	export interface ILoai {
		_id: string;
		ma: string;
		ten: string;
	}
}
