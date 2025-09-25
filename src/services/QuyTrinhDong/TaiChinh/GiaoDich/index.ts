import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getConfigMomo() {
	return axios.get(`${ip3}/momo/config`);
}

export async function postThongTinMomo(payload: { identityCode: string; redirectUrl: string }) {
	return axios.post(`${ip3}/momo/payment-url`, { ...payload, requestType: 'captureWallet' });
}

export const getSoDuViSinhVien = () => {
	return axios.get(`${ip3}/transaction/wallet/in-out/me`);
};

export const dongTruocHocPhi = (payLoad: any) => {
	return axios.post(`${ip3}/transaction/me/top-up`, payLoad);
};

export const thanhToanFullBill = (payLoad: any) => {
	return axios.post(`${ip3}/transaction/me`, payLoad);
};

export const huyThanhToanGiaoDich = (transactionId: string) => {
	return axios.post(`${ip3}/transaction/${transactionId}/me/cancel`);
};
