import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

const url = 'chi-tiet-thu';

export async function putThanhToanThu(payload: any) {
  return axios.put(`${ip3}/${url}/thanh-toan`, payload);
}

export async function deleteChiTietThu(ma: string | number) {
  return axios.delete(`${ip3}/${url}/dong/ma/${ma}`);
}

export async function getTemplateImport() {
  return axios.get(`${ip3}/${url}/import/xlsx/template`, {
    responseType: 'arraybuffer',
  });
}

export async function importChiTietThu(dot: number, file: any) {
  const form = new FormData();
  form.append('file', file);
  return axios.post(`${ip3}/${url}/import/chi-tiet-thu-by-dot/${dot}`, form);
}

export async function postTachHoaDonThu() {
  return axios.post(`${ip3}/${url}/tach-hoa-don`);
}
