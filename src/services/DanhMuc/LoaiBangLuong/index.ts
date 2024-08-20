import axios from '@/utils/axios';
import { ipNhanSu, ipTaiChinh} from '@/utils/ip';

export async function kiemTraCongThuc(congThuc: any) {
	return axios.put(`${ipTaiChinh}/danh-muc-luong-phu-cap/kiem-tra-cong-thuc`, { congThuc: congThuc });
}

export async function getDataBangChamCongDonViAll(thang: any, nam: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/don-vi/${thang}/${nam}`);
}

export async function checkQuyenGiamDoc() {
	return axios.get(`${ipNhanSu}/don-vi-can-bo-vi-tri/check-quyen`);
}
export async function getDetailData( thang: any, nam: any) {
  return axios.get(`${ipTaiChinh}/bang-luong/trang-thai-luong/${thang}/${nam}`);
}

export async function getThongTinLuong(nam: number, payload?: any) {
  return axios.get(`${ipTaiChinh}/bang-luong/list-thang-duyet/${nam}`, { params: { ...payload } });
}
