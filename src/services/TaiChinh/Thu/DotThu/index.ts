import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function kichHoatDotThu(id: string, type: 'active' | 'inactive') {
	return axios.put(`${ip3}/dot-thu/${id}/${type}`);
}

export async function thongKeDotThuChiTiet(dto: { dotThuIds: string[]; thoiGianKetThuc?: string }) {
	return axios.post(`${ip3}/bill/thong-ke/bill/dot/export`, dto, { responseType: 'arraybuffer' });
}

export async function thongKeDotThuChiTietLoaiKhoanThu(dto: { dotThuId: string }) {
	return axios.post(`${ip3}/bill/thong-ke/bill/loai-khoan-thu/export`, dto, { responseType: 'arraybuffer' });
}

export async function thongKeKhoanThuChiTiet(dto: {
	maKhoanThuList: string[];
	thoiGianBatDau: string;
	thoiGianKetThuc?: string;
}) {
	return axios.post(`${ip3}/bill/thong-ke/bill/khoan/export`, dto, { responseType: 'arraybuffer' });
}

export async function ketThucDotThu(idDotThu: string) {
	return axios.put(`${ip3}/dot-thu/${idDotThu}/ket-thuc`);
}
