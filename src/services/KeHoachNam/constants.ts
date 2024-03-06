export enum ETrangThaiKeHoachHoatDong {
	DU_THAO = 'Dự thảo',
	PHONG_TAI_CHINH_DUYET = 'Phòng tài chính duyệt',
	LANH_DAO_DUYET = 'Lãnh đạo duyệt',
	DA_DUYET = 'Đã duyệt',
}

export const colorTrangThaiKeHoachHoatDong: Record<ETrangThaiKeHoachHoatDong, string> = {
	[ETrangThaiKeHoachHoatDong.DU_THAO]: 'blue',
	[ETrangThaiKeHoachHoatDong.PHONG_TAI_CHINH_DUYET]: 'orange',
	[ETrangThaiKeHoachHoatDong.LANH_DAO_DUYET]: 'beige',
	[ETrangThaiKeHoachHoatDong.DA_DUYET]: 'green',
};
