import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export const thongKeTheoKhoanThu = (condition?: any) => {
	return axios.get(`${ip3}/bill-item/thong-ke/khoan-thu`, { params: { condition } });
};

export const thongKeDotThu = (idDotThu: string, condition?: any) => {
	return axios.get(`${ip3}/bill/dot-thu/${idDotThu}/thong-ke`, { params: { condition } });
};

export const applyDiscountManual = (payload?: { maUuDaiList: string[]; identityCode: string }) => {
	return axios.post(`${ip3}/bill/discount/apply`, payload);
};
