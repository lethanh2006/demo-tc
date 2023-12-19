import type { EDinhKy, EMaDoiTuongApDung, EMaDoiTuongApDungCanBo, EPhamViKhoanChi } from '../../constant';

declare module KhoanChi {
	export interface IRecord {
		_id: string;
		ma: string;
		thuocTinhLoc: (EMaDoiTuongApDung | EMaDoiTuongApDungCanBo)[];
		phamVi: EPhamViKhoanChi;
		maNguonChi: string;
		nguonChi: NguonChi.IRecord;
		ten: string;
		dinhKy: EDinhKy;
		chiTheoDot: true;
		donViKhoanChi: string;
		kichHoat: true;
	}
}
