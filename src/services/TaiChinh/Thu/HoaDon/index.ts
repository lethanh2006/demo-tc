import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';
import { buildFormData } from '@/utils/utils';

export const thongKeTheoKhoanThu = (condition?: any, filters?: any, headers?: any) => {
	return axios.get(`${ip3}/bill-item/thong-ke/khoan-thu`, { params: { condition, filters }, headers });
};

export const thongKeDotThu = (idDotThu: string, condition?: any) => {
	return axios.get(`${ip3}/bill/dot-thu/${idDotThu}/thong-ke`, { params: { condition } });
};

// ƯU ĐÃI HÓA ĐƠN

export const getUuDaiAvailable = (hoaDonId: string) => {
	return axios.get(`${ip3}/bill/${hoaDonId}/discount/available/all`);
};

export const applyDiscountManual = (payload?: any) => {
	return axios.post(`${ip3}/bill/discount/apply`, payload);
};

export const exportThongKeDotThu = (condition?: any) => {
	return axios.get(`${ip3}/bill/thong-ke/khoa-nganh/export`, {
		params: { condition },
		responseType: 'arraybuffer',
	});
};

export const thongKeKhoaNganhDotThu = (condition?: any) => {
	return axios.get(`${ip3}/bill/thong-ke/khoa-nganh`, { params: { condition } });
};

export const huyHoaDon = (billId: string, data: any) => {
	return axios.put(`${ip3}/bill/${billId}/close`, data);
};

//Đóng phiếu thu
export const exportBieuMauCloseBill = () => {
	return axios.get(`${ip3}/bill/export/template/close`, {
		responseType: 'arraybuffer',
	});
};

export const importCloseBill = (payload: any) => {
	const formData = buildFormData(payload);
	return axios.put(`${ip3}/bill/import/close/danh-sach`, formData);
};

export async function kiemTraCongNoSinhVien(file: any) {
	const files = file?.file?.fileList?.[0]?.originFileObj;
	const form = new FormData();
	form.append('file', files);
	return axios.post(`${ip3}/bill/thong-ke/bill/file/export`, form, {
		responseType: 'arraybuffer',
	});
}

// HÓA ĐƠN ĐIỆN TỬ
export async function phatHanhHoaDon(payload: any) {
	return axios.post(`${ip3}/bill/phat-hanh-hoa-don`, payload);
}

export async function chiTietHoaDonDienTu(transactionID: string) {
	return axios.get(`${ip3}/bill/hoa-don/transaction-id/${transactionID}`);
}

export async function thongKeHoaDonDienTu(payload?: { condition?: any; filters?: string[] }) {
	return axios.get(`${ip3}/bill/thong-ke-hoa-don`, { params: payload });
}

export async function capNhatHoaDonDienTu(ngay: string, params?: { theoNgayDoiSoat?: string }) {
	return axios.post(`${ip3}/bill/khoi-tao-thong-tin-hoa-don/${ngay}`, undefined, { params });
}

export async function capNhatTrangThaiCallback(type: 'bill' | 'dot', id: string) {
	return axios.post(`${ip3}/bill/recalback/${type}/${id}`);
}
