import { ip3 } from '@/utils/ip';
import axios from 'axios';

export const thongKeTheoHinhThucThanhToan = (payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/transaction/thong-ke/hinh-thuc-thanh-toan`, { params: payload });
};

export const getSoDuViSinhVien = (ssoId: string) => {
	return axios.get(`${ip3}/transaction/wallet/sinh-vien/${ssoId}`);
};

export const chuyenVienThanhToan = (payLoad: any) => {
	return axios.get(`${ip3}/transaction/chuyen-vien/pay`, payLoad);
};
