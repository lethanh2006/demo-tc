import { ETagColor } from '../base/constant';

export enum EDinhKy {
	THANG = 'Tháng',
	QUY = 'Quý',
	NAM = 'Năm',
	// HOC_KY = 'Học kỳ',
	// NAM_HOC = 'Năm học',
}

export const EMaDinhKy: Partial<Record<EDinhKy, string>> = {
	[EDinhKy.THANG]: 'thang',
	[EDinhKy.QUY]: 'quy',
	[EDinhKy.NAM]: 'nam',
	// [EDinhKy.HOC_KY]: 'hocKy',
	// [EDinhKy.NAM_HOC]: 'namHoc',
};

export enum EMaDoiTuongApDung {
	// CO_SO_DAO_TAO = 'coSoDaoTao',
	TRINH_DO_DAO_TAO = 'trinhDoDaoTao',
	// KHOA_HOC = 'khoaHoc',
	HINH_THUC_DAO_TAO = 'hinhThucDaoTao',
	KHOA = 'khoa',
	NIEN_KHOA = 'nienKhoa',
	NGANH = 'nganh',
	NAM_HOC = 'namHoc',
	HOC_KY = 'hocKy',
	LOP_HANH_CHINH = 'lopHanhChinh',
	LOP_TIN_CHI = 'lopTinChi',
	NGUOI_DUNG_CU_THE = 'nguoiDungCuThe',
}

export const EDoiTuongApDung: Record<EMaDoiTuongApDung, string> = {
	// [EMaDoiTuongApDung.CO_SO_DAO_TAO]: 'Cơ sở đào tạo',
	[EMaDoiTuongApDung.TRINH_DO_DAO_TAO]: 'Khóa học',
	[EMaDoiTuongApDung.HINH_THUC_DAO_TAO]: 'Hình thức đào tạo',
	[EMaDoiTuongApDung.KHOA]: 'Khoa',
	[EMaDoiTuongApDung.NIEN_KHOA]: 'Khóa sinh viên',
	[EMaDoiTuongApDung.NGANH]: 'Ngành',
	[EMaDoiTuongApDung.NAM_HOC]: 'Năm học',
	[EMaDoiTuongApDung.HOC_KY]: 'Học kỳ',
	[EMaDoiTuongApDung.LOP_HANH_CHINH]: 'Lớp hành chính',
	[EMaDoiTuongApDung.LOP_TIN_CHI]: 'Lớp học phần',
	[EMaDoiTuongApDung.NGUOI_DUNG_CU_THE]: 'Người dùng cụ thể',
};
export enum EMaDoiTuongApDungCanBo {
	DON_VI_HANH_CHINH = 'donViHanhChinh',
	VAI_TRO = 'vaiTro',
	HOC_HAM = 'hocHam',
	HOC_VI = 'hocVi',
	NGUOI_DUNG_CU_THE = 'nguoiDungCuThe',
}

export const EDoiTuongApDungCanBo: Record<EMaDoiTuongApDungCanBo, string> = {
	[EMaDoiTuongApDungCanBo.DON_VI_HANH_CHINH]: 'Đơn vị / Khoa',
	[EMaDoiTuongApDungCanBo.VAI_TRO]: 'Vai trò',
	[EMaDoiTuongApDungCanBo.HOC_HAM]: 'Học hàm',
	[EMaDoiTuongApDungCanBo.HOC_VI]: 'Học vị',
	[EMaDoiTuongApDungCanBo.NGUOI_DUNG_CU_THE]: 'Người dùng cụ thể',
};

export enum EPhamViKhoanChi {
	SINH_VIEN = 'Sinh viên',
	CAN_BO = 'Cán bộ nhân viên',
}

export enum EMaTrangThaiThanhToan {
	CHUA_THANH_TOAN = 'open',
	CHUA_THANH_TOAN_DU = 'underpaid',
	DA_THANH_TOAN_DU = 'paid',
	DONG = 'closed',
}

export const ETrangThaiThanhToan = {
	[EMaTrangThaiThanhToan.CHUA_THANH_TOAN]: 'Chưa thanh toán',
	[EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU]: 'Chưa thanh toán đủ',
	[EMaTrangThaiThanhToan.DA_THANH_TOAN_DU]: 'Đã thanh toán đủ',
	[EMaTrangThaiThanhToan.DONG]: 'Đóng',
};

export const EMauTrangThaiThanhToanTable = {
	[EMaTrangThaiThanhToan.CHUA_THANH_TOAN]: 'red',
	[EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU]: 'gold',
	[EMaTrangThaiThanhToan.DA_THANH_TOAN_DU]: 'green',
	[EMaTrangThaiThanhToan.DONG]: undefined,
};

export const EMauTrangThaiThanhToan = {
	[ETrangThaiThanhToan[EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU]]: 'rgb(220, 53, 69)',
	[ETrangThaiThanhToan[EMaTrangThaiThanhToan.CHUA_THANH_TOAN]]: 'rgb(255, 215, 34)',
	[ETrangThaiThanhToan[EMaTrangThaiThanhToan.DA_THANH_TOAN_DU]]: 'rgb(0, 128, 16)',
	[ETrangThaiThanhToan[EMaTrangThaiThanhToan.DONG]]: undefined,
};

export enum ELoaiThanhToan {
	bank = 'bank',
	manual = 'manual',
}

export const MapKeyLoaiThanhToan = {
	[ELoaiThanhToan.bank]: 'Thanh toán bằng mã định danh',
	[ELoaiThanhToan.manual]: 'Chuyên viên cập nhật',
};

export const QuyMacDinh = {
	quy01: 'Quỹ Phát triển hoạt động sự nghiệp',
	quy02: 'Quỹ khen thưởng và phúc lợi',
	quy03: 'Quỹ lương',
	quy04: 'Quỹ khoa học và công nghệ',
	quy05: 'Quỹ học bổng khuyến khích học tập',
	quy06: 'Quỹ khen thưởng sinh viên',
};

export enum EKieuHienThi {
	NAM = 'nam',
	THANG = 'thang',
	NGAY = 'ngay',
}

export const KieuHienThi = {
	[EKieuHienThi.NAM]: 'Năm',
	[EKieuHienThi.THANG]: 'Tháng',
	[EKieuHienThi.NGAY]: 'Ngày',
};

export enum EKieuDichVuThongKe {
	NGUON = 'Nguồn thu',
	KHOAN = 'Khoản thu',
	MUC = 'Mức thu',
}

export enum EMaLoaiTinhThueKhoanThu {
	KHONG_TINH_THUE = 'Không tính thuế',
	TINH_THUE = 'Tính thuế',
}

export const LoaiTinhThueKhoanThu = {
	[EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE]: 'Dịch vụ không tính thuế',
	[EMaLoaiTinhThueKhoanThu.TINH_THUE]: 'Dịch vụ có tính thuế',
};

export enum ELoaiXuatHoaDon {
	KHONG = 'Không xuất hóa đơn',
	XUAT_THU_CONG = 'Xuất hóa đơn thủ công',
	XUAT_NHAP_TU_DONG = 'Xuất nháp tự động',
	XUAT_TRUC_TIEP_DONG = 'Xuất trực tiếp tự động',
}

// export const LoaiXuatHoaDon = {
// 	[ELoaiXuatHoaDon.NHAP]: 'Xuất nháp',
// 	[ELoaiXuatHoaDon.TRUC_TIEP]: 'Xuất trực tiếp',
// };

export enum ECurrency {
	VND = 'VND',
	USD = 'USD',
	EUR = 'EUR',
}

// Giao dịch
export enum ETransactionType {
	DEPOSIT = 'deposit',
	WITHDRAW = 'withdraw',
	INTERNAL = 'internal',
	REFUND = 'refund',
}

export const transactionType: Record<ETransactionType, string> = {
	[ETransactionType.DEPOSIT]: 'Nộp tiền',
	[ETransactionType.WITHDRAW]: 'Rút tiền',
	[ETransactionType.INTERNAL]: 'Thanh toán',
	[ETransactionType.REFUND]: 'Hoàn trả',
};

export const colorTransactionType: Record<ETransactionType, string> = {
	[ETransactionType.DEPOSIT]: 'green',
	[ETransactionType.WITHDRAW]: 'yellow',
	[ETransactionType.INTERNAL]: 'purple',
	[ETransactionType.REFUND]: 'default',
};

export enum ETransactionPaymentType {
	BANK = 'bank',
	MANUAL = 'manual',
	MOMO_WALLET = 'momo-wallet',
	INTERNAL = 'internal',
}

export const transactionPaymentLabel: Record<ETransactionPaymentType, string> = {
	[ETransactionPaymentType.BANK]: 'Chuyển khoản ngân hàng',
	[ETransactionPaymentType.MANUAL]: 'Chuyên viên cập nhật',
	[ETransactionPaymentType.MOMO_WALLET]: 'Ví Momo',
	[ETransactionPaymentType.INTERNAL]: 'Hệ thống',
};

export enum ETransactionSourceType {
	EXTERNAL = 'external',
	WALLET = 'wallet',
	SYSTEM = 'system',
}

export enum ETransactionStatus {
	PENDING = 'pending',
	SUCCESS = 'success',
	FAIL = 'fail',
	CANCEL = 'cancel',
}

export const transactionStatus: Record<ETransactionStatus, string> = {
	[ETransactionStatus.PENDING]: 'Đang thực hiện',
	[ETransactionStatus.SUCCESS]: 'Thành công',
	[ETransactionStatus.FAIL]: 'Không thành công',
	[ETransactionStatus.CANCEL]: 'Đã hủy',
};

export const colorTransactionStatus: Record<ETransactionStatus, string> = {
	[ETransactionStatus.PENDING]: 'blue',
	[ETransactionStatus.SUCCESS]: 'green',
	[ETransactionStatus.FAIL]: 'red',
	[ETransactionStatus.CANCEL]: 'default',
};

// HÓA ĐƠN ĐIỆN TỬ

export enum ELoaiXuatHoaDonDienTu {
	NHAP = 'Nháp',
	TRUC_TIEP = 'Trực tiếp',
}

export enum ETrangThaiHoaDonDienTu {
	NHAP = 'Nháp',
	CHO_KY = 'Chờ ký',
	DA_PHAT_HANH = 'Đã phát hành',
	HUY = 'Hủy',
	PHATHANHTHATBAI = 'Phát hành thất bại',
}

export const colorTrangThaiHoaDonDienTu: Record<ETrangThaiHoaDonDienTu, string> = {
	[ETrangThaiHoaDonDienTu.NHAP]: 'blue',
	[ETrangThaiHoaDonDienTu.CHO_KY]: 'orange',
	[ETrangThaiHoaDonDienTu.DA_PHAT_HANH]: 'green',
	[ETrangThaiHoaDonDienTu.HUY]: 'default',
	[ETrangThaiHoaDonDienTu.PHATHANHTHATBAI]: 'red',
};

export enum ETrangThaiXuLyHoaDonDienTu {
	CHUA_TAO = 'Chưa tạo',
	CHUA_XU_LY = 'Chưa xử lý',
	DA_XU_LY = 'Đã xử lý',
}

export const colorTrangThaiXuLyHoaDonDienTu: Record<ETrangThaiXuLyHoaDonDienTu, ETagColor> = {
	[ETrangThaiXuLyHoaDonDienTu.CHUA_TAO]: ETagColor.DEFAULT,
	[ETrangThaiXuLyHoaDonDienTu.CHUA_XU_LY]: ETagColor.ORANGE,
	[ETrangThaiXuLyHoaDonDienTu.DA_XU_LY]: ETagColor.GREEN,
};
