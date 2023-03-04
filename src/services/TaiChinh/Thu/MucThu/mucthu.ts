import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function kichHoatMucThu(id: string) {
  return axios.put(`${ip3}/muc-thu/${id}/activate`);
}

export async function tatKichHoatMucThu(id: string) {
  return axios.put(`${ip3}/muc-thu/${id}/inactivate`);
}
