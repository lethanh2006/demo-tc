import axios from '@/utils/axios';
import { ipTaiChinh} from '@/utils/ip';

export async function updateTrangThaiBangLuong(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/don-vi/trang-thai-luong/${idDonVi}/${thang}/${nam}`, { ...payload });
}
