import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export const thongKeTheoHinhThucThanhToan = (payload?: { condition?: any; filters?: string[] }, headers?: any) => {
	return axios.get(`${ip3}/transaction/thong-ke/hinh-thuc-thanh-toan`, { params: payload, headers });
};

export const getSoDuViSinhVien = (ssoId: string, idDotThu?: string) => {
	return axios.get(`${ip3}/transaction/wallet/sinh-vien/${ssoId}/dot-thu/${idDotThu}`);
};

export const chuyenVienThanhToan = (payLoad: any, asUser?: boolean) => {
	return axios.post(`${ip3}/transaction/admin${asUser ? '/user' : ''}`, payLoad);
};

export const thongKeSoLuongGiaoDich = (type: 'ngay' | 'thang' | 'nam', payload: any, headers?: any) => {
	return axios.get(`${ip3}/transaction/thong-ke?mode=${type}`, { params: payload, headers });
};

export const thongKeSoLuongGiaoDichNganHang = (idDotThu: string, payload: any, headers?: any) => {
	return axios.get(`${ip3}/transaction/thong-ke/dot-thu/${idDotThu}/ngan-hang`, { params: payload, headers });
};

export async function xemTruocDoiSoatNganHang(file: any, luuDoiSoat: boolean, checkCccd?: boolean) {
	const files = file?.file?.fileList?.[0]?.originFileObj;
	const form = new FormData();
	form.append('file', files);
	return axios.post(
		`${ip3}/transaction/preview/doi-soat/du-lieu-ngan-hang${checkCccd ? '/cccd' : ''}${luuDoiSoat === true ? '?luuDoiSoat=1' : ''}`,
		form,
	);
}

export async function doiSoatNganHang(file: any, luuDoiSoat: boolean) {
	const files = file?.file?.fileList?.[0]?.originFileObj;
	const form = new FormData();
	form.append('file', files);
	return axios.post(
		`${ip3}/transaction/doi-soat/du-lieu-ngan-hang${luuDoiSoat === true ? '?luuDoiSoat=1' : ''}`,
		form,
		{
			responseType: 'arraybuffer',
		},
	);
}

export const huyGiaoDich = (transactionId: string, data: any) => {
	return axios.delete(`${ip3}/transaction/${transactionId}`, { data });
};

// THANH TOÁN MOMO

export async function getConfigMomo() {
	return axios.get(`${ip3}/momo/config`);
}

export async function postThongTinMomo(payload: { identityCode: string; redirectUrl: string }) {
	return axios.post(`${ip3}/momo/payment-url`, { ...payload, requestType: 'captureWallet' });
}

// CHẤP NHẬN HOÀN TRẢ

export async function postAcceptRefund(payload: { identityCodeList: string[]; ghiChu?: string }) {
	return axios.post(`${ip3}/transaction/accept/refund`, payload);
}

// THANH TOÁN TỰ ĐỘNG

export async function postThanhToanFull(payload: { billIdentityCode: string[] }) {
	return axios.post(`${ip3}/transaction/generate/internal/full`, payload);
}

// CHUYÊN VIÊN GẠCH NỢ

export async function postGachNo(payload: any) {
	return axios.post(
		`${ip3}/transaction/admin/pay-bill${Array.isArray(payload) ? '/many' : ''}`,
		Array.isArray(payload) ? { danhSachTransaction: payload } : payload,
	);
}

export async function phatHanhHoaDon(payload: any, isNhap: boolean) {
	return axios.post(`${ip3}/transaction/${isNhap ? 'chot-doi-soat' : 'phat-hanh-hoa-don'}`, payload);
}
