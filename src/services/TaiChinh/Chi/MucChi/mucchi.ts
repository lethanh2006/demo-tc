import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function kichHoatMucChi(id: string) {
  return axios.put(`${ip3}/muc-chi/${id}/activate`);
}

export async function tatKichHoatMucChi(id: string) {
  return axios.put(`${ip3}/muc-chi/${id}/inactivate`);
}
