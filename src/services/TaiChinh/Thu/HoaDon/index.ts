import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export const thongKeTheoKhoanThu = (payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/bill-item/thong-ke/khoan-thu`, { params: payload });
};

export const thongKeDotThu = (idDotThu: string, payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/bill/dot-thu/${idDotThu}/thong-ke`, { params: payload });
};

export const applyDiscountManual = (payload?: { maUuDaiList: string[]; identityCode: string }) => {
	return axios.post(`${ip3}/bill/discount/apply`, payload);
};
