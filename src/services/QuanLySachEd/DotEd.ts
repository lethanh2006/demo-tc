import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getDotDangKyEdPageable(payload: {
  page: number;
  limit: number;
  condition: any;
}) {
  return axios.get(`${ip3}/dot-dang-ky-ed/pageable`, { params: payload });
}

export async function getAllDotDangKyEd() {
  return axios.get(`${ip3}/dot-dang-ky-ed/pageable`);
}

export async function getDotDangKyEdTheoId(id: string) {
  return axios.get(`${ip3}/dot-dang-ky-ed/${id}`);
}

export async function postDotDangKyEd(payload: any) {
  return axios.post(`${ip3}/dot-dang-ky-ed`, payload);
}

export async function putDotDangKyEd(id: string, payload: any) {
  return axios.put(`${ip3}/dot-dang-ky-ed/${id}`, payload);
}

export async function putKetThucDotDangKyEd(id: string) {
  return axios.put(`${ip3}/dot-dang-ky-ed/${id}/ket-thuc`);
}

export async function putKichHoatDotDangKyEd(id: string) {
  return axios.put(`${ip3}/dot-dang-ky-ed/${id}/kich-hoat`);
}

export async function deleteDotDangKyEd(id: string) {
  return axios.delete(`${ip3}/dot-dang-ky-ed/${id}`);
}
