import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getTaiKhoanEdPageable(payload: { page: number; limit: number; cond: any }) {
  return axios.get(`${ip3}/dang-ky-sach-ed/tai-khoan-ed/pageable`, { params: payload });
}
