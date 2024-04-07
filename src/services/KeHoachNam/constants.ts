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

//Lãnh đạo duyệt
export enum ETrangThaiLanhDaoDuyet {
	DU_THAO = 'DU_THAO',
	CHO_DUYET = 'CHO_DUYET',
	DA_DUYET = 'DA_DUYET',
	YEU_CAU_CHINH_SUA = 'YEU_CAU_CHINH_SUA',
}

export const mapTrangThaiLanhDaoDuyet: Record<ETrangThaiLanhDaoDuyet, string> = {
	[ETrangThaiLanhDaoDuyet.DU_THAO]: 'Dự thảo',
	[ETrangThaiLanhDaoDuyet.CHO_DUYET]: 'Chờ duyệt',
	[ETrangThaiLanhDaoDuyet.DA_DUYET]: 'Đã duyệt',
	[ETrangThaiLanhDaoDuyet.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
};

export const colorTrangThaiLanhDaoDuyet: Record<ETrangThaiLanhDaoDuyet, string> = {
	[ETrangThaiLanhDaoDuyet.DU_THAO]: 'yellow',
	[ETrangThaiLanhDaoDuyet.CHO_DUYET]: 'blue',
	[ETrangThaiLanhDaoDuyet.DA_DUYET]: 'green',
	[ETrangThaiLanhDaoDuyet.YEU_CAU_CHINH_SUA]: 'orange',
};

//Phòng tài chính duyệt
export enum ETrangThaiPhongTaiChinhDuyet {
	DU_THAO = 'DU_THAO',
	CHO_DUYET = 'CHO_DUYET',
	DA_DUYET = 'DA_DUYET',
	YEU_CAU_CHINH_SUA = 'YEU_CAU_CHINH_SUA',
	KHONG_YEU_CAU_DUYET_DU_TOAN = 'KHONG_YEU_CAU_DUYET_DU_TOAN',
}

export const mapTrangThaiPhongTaiChinhDuyet: Record<ETrangThaiPhongTaiChinhDuyet, string> = {
	[ETrangThaiPhongTaiChinhDuyet.DU_THAO]: 'Dự thảo',
	[ETrangThaiPhongTaiChinhDuyet.CHO_DUYET]: 'Chờ duyệt',
	[ETrangThaiPhongTaiChinhDuyet.DA_DUYET]: 'Đã duyệt',
	[ETrangThaiPhongTaiChinhDuyet.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
	[ETrangThaiPhongTaiChinhDuyet.KHONG_YEU_CAU_DUYET_DU_TOAN]: 'Không yêu cầu dự toán',
};

export const colorTrangThaiPhongTaiChinhDuyet: Record<ETrangThaiPhongTaiChinhDuyet, string> = {
	[ETrangThaiPhongTaiChinhDuyet.DU_THAO]: 'yellow',
	[ETrangThaiPhongTaiChinhDuyet.CHO_DUYET]: 'blue',
	[ETrangThaiPhongTaiChinhDuyet.DA_DUYET]: 'green',
	[ETrangThaiPhongTaiChinhDuyet.YEU_CAU_CHINH_SUA]: 'orange',
	[ETrangThaiPhongTaiChinhDuyet.KHONG_YEU_CAU_DUYET_DU_TOAN]: 'red',
};
