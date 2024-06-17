import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function kichHoatDotThu(id: string, type: 'active' | 'inactive') {
	return axios.put(`${ip3}/dot-thu/${id}/${type}`);
}

export async function thongKeDotThuChiTiet(
	dto: {
		dotThuIds: string[],
		thoiGianKetThuc?: Date
	}
) {
	return axios.post(`${ip3}/dot-thu/thong-ke/bill/dot/export`, dto, { responseType: 'arraybuffer' });
}

export async function thongKeKhoanThuChiTiet(
	dto: {
		maKhoanThuList: string[];
		thoiGianBatDau: Date,
		thoiGianKetThuc?: Date
	}
) {
	return axios.post(`${ip3}/dot-thu/thong-ke/bill/dot/export`, dto, { responseType: 'arraybuffer' });
}

