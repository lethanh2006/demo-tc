import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function kichHoatDotThu(id: string) {
	return axios.put(`${ip3}/dot-thu/${id}/active`);
}

export async function tatKichHoatDotThu(id: string) {
	return axios.put(`${ip3}/dot-thu/${id}/inactive`);
}

export async function thongKeDotThuChiTiet(id: string) {
	return axios.get(`${ip3}/dot-thu/${id}/thong-ke/bill/export`, { responseType: 'arraybuffer' });
}
