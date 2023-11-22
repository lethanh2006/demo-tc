import { type ToChucNhanSu } from '@/services/ToChucNhanSu/typing';
import type { NganhDaoTao } from '../Nganh/typing';
import type { SinhVien } from '../SinhVien/typing';

declare module LopHanhChinh {
	export interface IRecord {
		_id: string;
		ten: string;
		maKhoaSinhVien: string;
		khoaSinhVien?: KhoaSinhVien.IRecord;
		maNganh: string;
		nganh?: NganhDaoTao.IRecordCoSo;
		siSo: number;
		nhanSuSsoId?: string;
		nhanSu?: ToChucNhanSu.INhanSu;
		createdAt?: string;
		updatedAt?: string;
	}

	export interface IRecordSinhVien {
		_id: string;
		lopHanhChinhId: string;
		lopHanhChinh?: IRecord;
		sinhVienSsoId: string;
		sinhVien?: SinhVien.IRecord;
	}
}
