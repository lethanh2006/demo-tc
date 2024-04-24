import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function kichHoatDotThu(id: string, type: 'active' | 'inactive') {
	return axios.put(`${ip3}/dot-thu/${id}/${type}`);
}

export async function thongKeDotThuChiTiet(dotThuIds: string[]) {
	return axios.post(`${ip3}/dot-thu/thong-ke/bill/export`, { dotThuIds }, { responseType: 'arraybuffer' });
}
