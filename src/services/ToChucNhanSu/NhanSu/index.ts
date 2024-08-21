import { ipNhanSu } from '@/utils/ip';
import axios from 'axios';

export async function getThongTinNhanSu() {
	return axios.get(`${ipNhanSu}/thong-tin-nhan-su/me`);
}

export async function getChucVuNhanSu() {
	return axios.get(`${ipNhanSu}/thong-tin-nhan-su/lich-tuan/chuc-vu`);
}

export async function getAllNhanSu() {
  return axios.get(`${ipNhanSu}/thong-tin-nhan-su/sap-xep-nhan-su`);
}

export async function getAllNhanSuDuocTinhLuong() {
  return axios.get(`${ipNhanSu}/don-vi-can-bo-vi-tri/danh-sach-luong`);
}

