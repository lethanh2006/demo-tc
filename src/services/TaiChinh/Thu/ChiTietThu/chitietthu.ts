import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

const url = 'chi-tiet-thu';

export async function putChiTietThu(ma: string | number, payload: any) {
  return axios.put(`${ip3}/${url}/ma-thanh-toan/${ma}`, payload);
}

export async function deleteChiTietThu(ma: string | number) {
  return axios.delete(`${ip3}/${url}/ma-thanh-toan/${ma}`);
}
