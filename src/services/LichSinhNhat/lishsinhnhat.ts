import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getLichSinhNhat(month: string) {
  return axios.get(`${ip3}/odoo-user/sinh-nhat/${month}`);
}