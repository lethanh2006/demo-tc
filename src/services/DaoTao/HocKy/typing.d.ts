declare module HocKy {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		soThuTu: number;
		namHocId: string;
		namHoc?: NamHoc.IRecord;
		// maTrinhDoDaoTao: string;
		// trinhDoDaoTao?: TrinhDoDaoTao.IRecordCoSo;
		// maHinhThucDaoTao: string;
		// hinhThucDaoTao: HinhThucDaoTao.IRecordCoSo;

		thoiGianBatDau: string;
		soTuan: number;
		isKyChinh: boolean;
		// isToChucDangKyNhuCau: boolean;

		active?: boolean;
		// trinhDoDaoTaoId: string;
		// trinhDoDaoTao?: TrinhDoDaoTao.IRecordCoSo;
		// hinhThucDaoTaoId: string;
		// hinhThucDaoTao?: HinhThucDaoTao.IRecordCoSo;
		// sySoDuKienTuChon: number;

		kyHienTai?: boolean;
	}
}
