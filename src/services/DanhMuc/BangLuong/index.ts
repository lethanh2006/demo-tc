import axios from '@/utils/axios';
import { ip3, ipNhanSu } from '@/utils/ip';

export async function kiemTraCongThuc(congThuc: any) {
	return axios.put(`${ip3}/danh-muc-luong-phu-cap/kiem-tra-cong-thuc`, { congThuc: congThuc });
}

export async function getDataBangChamCongDonViAll(thang: any, nam: any) {
	return axios.get(`${ip3}/bang-luong/don-vi/${thang}/${nam}`);
}

export async function checkQuyenGiamDoc() {
	return axios.get(`${ipNhanSu}/don-vi-can-bo-vi-tri/check-quyen`);
}
export async function getDetailData(idDonVi: string, thang: any, nam: any) {
  return axios.get(`${ip3}/bang-luong/don-vi/trang-thai-luong/${idDonVi}/${thang}/${nam}`);
}
