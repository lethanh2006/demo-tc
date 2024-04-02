import axios from '@/utils/axios';
import { ipTaiChinh } from '@/utils/ip';

export async function updateTrangThaiBangLuong(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/don-vi/trang-thai-luong/${idDonVi}/${thang}/${nam}`, { ...payload });
}
export async function updateTrangThaiBangLuongLamThemGio(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/don-vi/trang-thai-lam-them-gio/${idDonVi}/${thang}/${nam}`, {
		...payload,
	});
}
export async function updateTrangThaiBangLuongTangThem(idDonVi: string, thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/don-vi/trang-thai-luong-dot-hai/${idDonVi}/${thang}/${nam}`, {
		...payload,
	});
}
export async function exportBangLuong(idDonVi?: string, thang?: any, nam?: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/tong`, {
		params: { condition: { idDonVi: idDonVi, thang: thang, nam: nam } },
		responseType: 'arraybuffer',
	});
}
export async function exportBangLuongMauNganHang(idDonVi?: string, thang?: any, nam?: any) {
  return axios.get(`${ipTaiChinh}/bang-luong/export/mau-ngan-hang`, {
    params: { condition: { idDonVi: idDonVi, thang: thang, nam: nam } },
    responseType: 'arraybuffer',
  });
}
export async function exportBangLuongMau07(idDonVi?: string, thang?: any, nam?: any) {
  return axios.get(`${ipTaiChinh}/bang-luong/export/mau-07`, {
    params: { condition: { idDonVi: idDonVi, thang: thang, nam: nam } },
    responseType: 'arraybuffer',
  });
}
export async function exportBangLuongNgachBac(idDonVi?: string, thang?: any, nam?: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/danh-sach`, {
		params: { condition: { idDonVi: idDonVi, thang: thang, nam: nam } },
		responseType: 'arraybuffer',
	});
}
export async function exportBangLamThemGio(idDonVi?: string, thang?: any, nam?: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/lam-them-gio`, {
		params: { condition: { idDonVi: idDonVi, thang: thang, nam: nam } },
		responseType: 'arraybuffer',
	});
}

export async function updateTrangThaiBangLuongDotMot(thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/trang-thai-luong-dot-mot/${thang}/${nam}`, {
		...payload,
	});
}

export async function updateTrangThaiBangLuongDotHai(thang: any, nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/trang-thai-luong-dot-hai/${thang}/${nam}`, {
		...payload,
	});
}

export async function handleInitData(thang: any, nam: any, payload: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/init/thang/${thang}/nam/${nam}`, { params: { ...payload } });
}
