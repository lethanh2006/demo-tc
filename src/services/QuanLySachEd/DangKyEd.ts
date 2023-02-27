import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getDangKySachEdPageable(payload: {
  page: number;
  limit: number;
  condition: any;
}) {
  return axios.get(`${ip3}/dang-ky-sach-ed/pageable`, { params: payload });
}

export async function getMyDangKySachEd(id: string) {
  return axios.get(`${ip3}/dang-ky-sach-ed/my?dot=${id}`);
}

export async function getExportDangKySachEd(idDotDangKy: string) {
  return axios.get(`${ip3}/dang-ky-sach-ed/export?dotDangKy=${idDotDangKy}`, {
    responseType: 'arraybuffer',
  });
}

export async function getDangKySachPrice(code: string) {
  return axios.get(`${ip3}/dang-ky-sach-ed/price/${code}`);
}

export async function postDangKySachEd(payload: DangKySachEd.PostRecord) {
  return axios.post(`${ip3}/dang-ky-sach-ed`, payload);
}

export async function putDangKySachEd(id: string, payload: DangKySachEd.PostRecord) {
  return axios.put(`${ip3}/dang-ky-sach-ed/${id}`, payload);
}

export async function putKhoaDotThanhToan(idDotDangKy: string) {
  return axios.put(`${ip3}/dang-ky-sach-ed/khoa-thanh-toan/dot-dang-ky/${idDotDangKy}`);
}

export async function deleteDangKySachEd(id: string) {
  return axios.delete(`${ip3}/dang-ky-sach-ed/${id}`);
}
