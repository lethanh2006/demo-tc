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
