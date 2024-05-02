import type { KeHoachNam } from './typing';

export enum ELoaiPhongBan {
	LANH_DAO = 'LANH_DAO',
	PHONG_TAI_CHINH = 'PHONG_TAI_CHINH',
}

//Dự toán kinh phí
export enum EDonViTinh {
	NGUOI = 'NGUOI',
	NGAY = 'NGAY',
	KHAC = 'KHAC',
}

export const mapDonViTinh: Record<EDonViTinh, string> = {
	[EDonViTinh.NGUOI]: 'Người',
	[EDonViTinh.NGAY]: 'Ngày',
	[EDonViTinh.KHAC]: 'Khác',
};

export enum ETrangThaiKeHoachHoatDong {
	DU_THAO = 'DU_THAO',
	CHO_DUYET = 'CHO_DUYET',
	DA_DUYET = 'DA_DUYET',
	YEU_CAU_CHINH_SUA = 'YEU_CAU_CHINH_SUA',
	KHONG_YEU_CAU_DUYET_DU_TOAN = 'KHONG_YEU_CAU_DUYET_DU_TOAN',
	CHO_DON_VI_DUYET = 'CHO_DON_VI_DUYET',
	YEU_CAU_DON_VI_CHINH_SUA = 'YEU_CAU_DON_VI_CHINH_SUA',
}

export const mapTrangThaiKeHoachHoatDong: Record<ETrangThaiKeHoachHoatDong, string> = {
	[ETrangThaiKeHoachHoatDong.DU_THAO]: 'Dự thảo',
	[ETrangThaiKeHoachHoatDong.CHO_DUYET]: 'Chờ duyệt',
	[ETrangThaiKeHoachHoatDong.DA_DUYET]: 'Đã duyệt',
	[ETrangThaiKeHoachHoatDong.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
	[ETrangThaiKeHoachHoatDong.KHONG_YEU_CAU_DUYET_DU_TOAN]: 'Không YC dự toán',
	[ETrangThaiKeHoachHoatDong.CHO_DON_VI_DUYET]: 'Chờ đơn vị duyệt',
	[ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA]: 'YC đơn vị chỉnh sửa',
};

export const colorTrangThaiKeHoachHoatDong: Record<ETrangThaiKeHoachHoatDong, string> = {
	[ETrangThaiKeHoachHoatDong.DU_THAO]: 'yellow',
	[ETrangThaiKeHoachHoatDong.CHO_DUYET]: 'blue',
	[ETrangThaiKeHoachHoatDong.DA_DUYET]: 'green',
	[ETrangThaiKeHoachHoatDong.YEU_CAU_CHINH_SUA]: 'orange',
	[ETrangThaiKeHoachHoatDong.KHONG_YEU_CAU_DUYET_DU_TOAN]: 'red',
	[ETrangThaiKeHoachHoatDong.CHO_DON_VI_DUYET]: 'pink',
	[ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA]: 'purple',
};

export enum EYKienDuToanKinhPhi {
	NOI_BO = 'NOI_BO',
	CONG_KHAI = 'CONG_KHAI',
}

export const mapYKienDuToanKinhPhi: Record<EYKienDuToanKinhPhi, string> = {
	[EYKienDuToanKinhPhi.NOI_BO]: 'Nội bộ',
	[EYKienDuToanKinhPhi.CONG_KHAI]: 'Công khai',
};

export const colorYKienDuToanKinhPhi: Record<EYKienDuToanKinhPhi, string> = {
	[EYKienDuToanKinhPhi.NOI_BO]: 'blue',
	[EYKienDuToanKinhPhi.CONG_KHAI]: 'green',
};

export const fieldTThongKeDuToanKinhPhi: Record<any, keyof KeHoachNam.IThongKeTaiChinh> = {
	[ETrangThaiKeHoachHoatDong.CHO_DUYET]: 'choDuyet',
	[ETrangThaiKeHoachHoatDong.DA_DUYET]: 'daDuyet',
	[ETrangThaiKeHoachHoatDong.DU_THAO]: 'duThao',
	[ETrangThaiKeHoachHoatDong.YEU_CAU_CHINH_SUA]: 'yeuCauChinhSua',
};

export enum EDoiTuongKinhPhi {
	SINH_VIEN = 'SINH_VIEN',
	GIANG_VIEN = 'GIANG_VIEN',
	CAN_BO = 'CAN_BO',
	KHAC = 'KHAC',
}

export const mapDoiTuongKinhPhi: Record<EDoiTuongKinhPhi, string> = {
	[EDoiTuongKinhPhi.SINH_VIEN]: 'Sinh viên',
	[EDoiTuongKinhPhi.GIANG_VIEN]: 'Giảng viên',
	[EDoiTuongKinhPhi.CAN_BO]: 'Cán bộ',
	[EDoiTuongKinhPhi.KHAC]: 'Khác',
};
