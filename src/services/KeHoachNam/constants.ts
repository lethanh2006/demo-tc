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

export enum ETrangThaiDieuPhoiPhongTaiChinh {
	CHUA_XU_LY = 'CHUA_XU_LY',
	DA_XU_LY = 'DA_XU_LY',
	YEU_CAU_CHINH_SUA = 'YEU_CAU_CHINH_SUA',
}

export const mapTrangThaiDieuPhoiPhongTaiChinh: Record<ETrangThaiDieuPhoiPhongTaiChinh, string> = {
	[ETrangThaiDieuPhoiPhongTaiChinh.CHUA_XU_LY]: 'Chưa xử lý',
	[ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY]: 'Đã xử lý',
	[ETrangThaiDieuPhoiPhongTaiChinh.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
};

export const colorTrangThaiDieuPhoiPhongTaiChinh: Record<ETrangThaiDieuPhoiPhongTaiChinh, string> = {
	[ETrangThaiDieuPhoiPhongTaiChinh.CHUA_XU_LY]: 'blue',
	[ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY]: 'green',
	[ETrangThaiDieuPhoiPhongTaiChinh.YEU_CAU_CHINH_SUA]: 'orange',
};

//Thống kê
//Kế hoạch năm
export enum EThongKeKeHoachNam {
	KE_HOACH_NAM = 'Tổng số',
	KE_HOACH_NAM_CO_KE_HOACH_HOAT_DONG = 'Đã xây dựng KHHĐ',
	KE_HOACH_NAM_CHUA_CO_KE_HOACH_HOAT_DONG = 'Chưa xây dựng KHHĐ',
	KE_HOACH_NAM_CO_DU_TRU_KINH_PHI = 'Có nguồn kinh phí',
}

export const colorThongKeKeHoachNam: Record<EThongKeKeHoachNam, string> = {
	[EThongKeKeHoachNam.KE_HOACH_NAM]: 'blue',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CO_KE_HOACH_HOAT_DONG]: 'orange',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CHUA_CO_KE_HOACH_HOAT_DONG]: 'red',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CO_DU_TRU_KINH_PHI]: 'green',
};

export const fieldThongKeKeHoachNam: Record<EThongKeKeHoachNam, keyof KeHoachNam.IThongKeKeHoachNamTungNam> = {
	[EThongKeKeHoachNam.KE_HOACH_NAM]: 'keHoachNam',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CO_KE_HOACH_HOAT_DONG]: 'keHoachNamCoKeHoachHoatDong',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CHUA_CO_KE_HOACH_HOAT_DONG]: 'keHoachNamChuaCoKeHoachHoatDong',
	[EThongKeKeHoachNam.KE_HOACH_NAM_CO_DU_TRU_KINH_PHI]: 'keHoachNamCoDuTruKinhPhi',
};

export enum ETrangThaiMucDoHoanThanh {
	DA_HOAN_THANH = 'DA_HOAN_THANH',
	KHONG_HOAN_THANH = 'KHONG_HOAN_THANH',
}

export const mapTrangThaiMucDoHoanThanh: Record<ETrangThaiMucDoHoanThanh, string> = {
	[ETrangThaiMucDoHoanThanh.DA_HOAN_THANH]: 'Đã hoàn thành',
	[ETrangThaiMucDoHoanThanh.KHONG_HOAN_THANH]: 'Không hoàn thành',
};

//Kế hoạch năm
export enum ETrangThaiLanhDaoDuyetKHN {
	DU_THAO = 'Dự thảo',
	DA_DUYET = 'Đã duyệt',
	YEU_CAU_CHINH_SUA = 'Yêu cầu chỉnh sửa',
	CHO_LANH_DAO_DUYET = 'Chờ lãnh đạo duyệt',
	YEU_CAU_PHONG_TCHC_CHINH_SUA = 'Yêu cầu phòng Tổ chức hành chính chỉnh sửa',
	CHO_PHONG_TCHC_DUYET = 'Chờ phòng Tổ chức hành chính duyệt',
}

export const colorTrangThaiLanhDaoDuyetKHN: Record<ETrangThaiLanhDaoDuyetKHN, string> = {
	[ETrangThaiLanhDaoDuyetKHN.DU_THAO]: 'yellow',
	[ETrangThaiLanhDaoDuyetKHN.DA_DUYET]: 'green',
	[ETrangThaiLanhDaoDuyetKHN.YEU_CAU_CHINH_SUA]: 'orange',
	[ETrangThaiLanhDaoDuyetKHN.CHO_LANH_DAO_DUYET]: 'blue',
	[ETrangThaiLanhDaoDuyetKHN.CHO_PHONG_TCHC_DUYET]: 'pink',
	[ETrangThaiLanhDaoDuyetKHN.YEU_CAU_PHONG_TCHC_CHINH_SUA]: 'purple',
};

export const mapNameTrangThaiLanhDaoDuyetKHN: Record<ETrangThaiLanhDaoDuyetKHN, string> = {
	[ETrangThaiLanhDaoDuyetKHN.DU_THAO]: 'Dự thảo',
	[ETrangThaiLanhDaoDuyetKHN.DA_DUYET]: 'Đã duyệt',
	[ETrangThaiLanhDaoDuyetKHN.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
	[ETrangThaiLanhDaoDuyetKHN.CHO_LANH_DAO_DUYET]: 'Chờ lãnh đạo duyệt',
	[ETrangThaiLanhDaoDuyetKHN.YEU_CAU_PHONG_TCHC_CHINH_SUA]: 'Yêu cầu phòng TCHC chỉnh sửa',
	[ETrangThaiLanhDaoDuyetKHN.CHO_PHONG_TCHC_DUYET]: 'Chờ phòng TCHC tiếp nhận',
};

export enum ETrangThaiPhongTaiChinhKHN {
	DU_THAO = 'Dự thảo',
	DA_DUYET = 'Đã duyệt',
	CHO_PHONG_TAI_CHINH_DUYET = 'Chờ phòng tài chính duyệt',
	KHONG_CO_NGUON_KINH_PHI = 'Không có nguồn kinh phí',
	YEU_CAU_CHINH_SUA = 'Yêu cầu chỉnh sửa',
	// CHO_PHONG_TCHC_DUYET = 'Chờ phòng Tổ chức hành chính duyệt',
	// YEU_CAU_PHONG_TCHC_CHINH_SUA = 'Yêu cầu phòng Tổ chức hành chính chỉnh sửa',
}

export const colorTrangThaiPhongTaiChinhKHN: Record<ETrangThaiPhongTaiChinhKHN, string> = {
	[ETrangThaiPhongTaiChinhKHN.DU_THAO]: 'yellow',
	[ETrangThaiPhongTaiChinhKHN.DA_DUYET]: 'green',
	[ETrangThaiPhongTaiChinhKHN.CHO_PHONG_TAI_CHINH_DUYET]: 'blue',
	[ETrangThaiPhongTaiChinhKHN.KHONG_CO_NGUON_KINH_PHI]: 'red',
	[ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA]: 'orange',
	// [ETrangThaiPhongTaiChinhKHN.CHO_PHONG_TCHC_DUYET]: 'pink',
	// [ETrangThaiPhongTaiChinhKHN.YEU_CAU_PHONG_TCHC_CHINH_SUA]: 'purple',
};

export const mapNameTrangThaiPhongTaiChinhKHN: Record<ETrangThaiPhongTaiChinhKHN, string> = {
	[ETrangThaiPhongTaiChinhKHN.DU_THAO]: 'Dự thảo',
	[ETrangThaiPhongTaiChinhKHN.DA_DUYET]: 'Đã duyệt',
	[ETrangThaiPhongTaiChinhKHN.CHO_PHONG_TAI_CHINH_DUYET]: 'Chờ phòng tài chính duyệt',
	[ETrangThaiPhongTaiChinhKHN.KHONG_CO_NGUON_KINH_PHI]: 'Không có nguồn kinh phí',
	[ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA]: 'Yêu cầu chỉnh sửa',
	// [ETrangThaiPhongTaiChinhKHN.CHO_PHONG_TCHC_DUYET]: 'Chờ phòng TCHC tiếp nhận',
	// [ETrangThaiPhongTaiChinhKHN.YEU_CAU_PHONG_TCHC_CHINH_SUA]: 'Yêu cầu phòng TCHC chỉnh sửa',
};