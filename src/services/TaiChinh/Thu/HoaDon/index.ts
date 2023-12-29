import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export const thongKeTheoKhoanThu = (payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/bill-item/thong-ke/khoan-thu`, { params: payload });
};
