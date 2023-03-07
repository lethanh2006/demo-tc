import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function getNguonChi(payload: { page: number; limit: number }) {
  return axios.get(`${ip3}/nguon-chi/page?page=${payload.page}&limit=${payload.limit}`);
}

export async function kichHoatNguonChi(id: string) {
  return axios.put(`${ip3}/nguon-chi/${id}/activate`);
}

export async function tatKichHoatNguonChi(id: string) {
  return axios.put(`${ip3}/nguon-chi/${id}/inactivate`);
}
