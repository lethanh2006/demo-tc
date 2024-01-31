export enum ELoaiLopHocPhan {
	CHINH = 'C',
	LY_THUYET = 'LT',
	THUC_HANH = 'TH',
	THI_NGHIEM = 'TN',
	BAI_TAP = 'BT',
	BAI_TAP_LOP = 'BTL',
	DO_AN_TOT_NGHIEP = 'DATN',
}

export const ETenLoaiLopHocPhan: Record<ELoaiLopHocPhan, string> = {
	[ELoaiLopHocPhan.CHINH]: 'Lớp học phần',
	[ELoaiLopHocPhan.LY_THUYET]: 'Lớp lý thuyết',
	[ELoaiLopHocPhan.THUC_HANH]: 'Lớp thực hành',
	[ELoaiLopHocPhan.THI_NGHIEM]: 'Lớp thí nghiệm',
	[ELoaiLopHocPhan.BAI_TAP]: 'Lớp bài tập',
	[ELoaiLopHocPhan.BAI_TAP_LOP]: 'Lớp bài tập lớn',
	[ELoaiLopHocPhan.DO_AN_TOT_NGHIEP]: 'Lớp đồ án tốt nghiệp',
};

export enum ETrangThaiLopHocPhan {
	MO = 'Mở',
	DONG = 'Đóng',
}

export enum EHinhThucGiangDay {
	ONLINE = 'ONLINE',
	TRUC_TIEP = 'TRUC_TIEP',
}
