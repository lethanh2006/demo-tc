import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

const url = 'chi-tiet-chi';

export async function putChiTietChi(ma: string | number, payload: any) {
  return axios.put(`${ip3}/${url}/ma-thanh-toan/${ma}`, payload);
}

export async function deleteChiTietChi(ma: string | number) {
  return axios.delete(`${ip3}/${url}/ma-thanh-toan/${ma}`);
}
