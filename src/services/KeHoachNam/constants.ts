export enum ETrangThaiKeHoachHoatDong {
	DU_THAO = 'Dự thảo',
	CHO_DUYET = 'Chờ duyệt',
	PHONG_TAI_CHINH_DUYET = 'Phòng tài chính duyệt',
	LANH_DAO_DUYET = 'Lãnh đạo duyệt',
	DA_DUYET = 'Đã duyệt',
}

export const colorTrangThaiKeHoachHoatDong: Record<ETrangThaiKeHoachHoatDong, string> = {
	[ETrangThaiKeHoachHoatDong.DU_THAO]: 'yellow',
	[ETrangThaiKeHoachHoatDong.CHO_DUYET]: 'blue',
	[ETrangThaiKeHoachHoatDong.PHONG_TAI_CHINH_DUYET]: 'orange',
	[ETrangThaiKeHoachHoatDong.LANH_DAO_DUYET]: 'beige',
	[ETrangThaiKeHoachHoatDong.DA_DUYET]: 'green',
};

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
