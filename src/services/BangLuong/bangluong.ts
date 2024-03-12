import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function updateTrangThaiBangLuong(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ip3}/bang-luong/don-vi/trang-thai-luong/${idDonVi}/${thang}/${nam}`, { ...payload });
}
