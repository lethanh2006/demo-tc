import axios from '@/utils/axios';
import { ipTaiChinh } from '@/utils/ip';

export async function updateTrangThaiBangLuong(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/don-vi/trang-thai-luong/${idDonVi}/${thang}/${nam}`, { ...payload });
}
export async function exportBangLuong(idDonVi: string, thang: any, nam: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/bang-luong`, {
		params: { condition:{idDonVi: idDonVi, thang: thang, nam: nam} },
		responseType: 'arraybuffer',
	});
}
export async function exportBangLamThemGio(idDonVi: string, thang: any, nam: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/lam-them-gio`, {
    params: { condition:{idDonVi: idDonVi, thang: thang, nam: nam} },
    responseType: 'arraybuffer',
	});
}
