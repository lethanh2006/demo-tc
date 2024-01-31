import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import type { ELoaiDinhKyMucPhi, ELoaiMucPhiSlink } from '../constant';
import type { ECurrency } from '@/services/TaiChinh/constant';

declare module MucThuSlink {
	export interface IRecord {
		_id: string;
		maNamHoc: string;
		ten: string;
		loai: ELoaiMucPhiSlink;

		maDoiTuong: string;
		maMucThu: string;
		tenMucThu?: string;
		currency: ECurrency;
		unitAmount: number; // 0;
		//   maKhoanThu: string;
		// tenKhoanThu: string;
		unitLabel?: string;

		cauHinh?: Partial<TCauHinhMucThuSlink>;
	}

	export type TCauHinhMucThuSlink = {
		loaiDinhKy: ELoaiDinhKyMucPhi;
	};
}
