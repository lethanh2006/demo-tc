export enum ELoaiMucPhiSlink {
	KTX = 'KTX',
}

export enum ELoaiDinhKyMucPhi {
	MOT_LAN = 'MOT_LAN',
	THEO_THANG = 'THEO_THANG',
	THEO_NAM = 'THEO_NAM',
}

export const loaiDinhKyMucPhi: Record<ELoaiDinhKyMucPhi, string> = {
	[ELoaiDinhKyMucPhi.MOT_LAN]: 'Một lần',
	[ELoaiDinhKyMucPhi.THEO_THANG]: 'Theo tháng',
	[ELoaiDinhKyMucPhi.THEO_NAM]: 'Theo năm',
};
