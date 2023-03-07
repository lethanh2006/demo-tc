import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function kichHoatDotChi(id: string) {
  return axios.put(`${ip3}/dot-chi/${id}/activate`);
}

export async function tatKichHoatDotChi(id: string) {
  return axios.put(`${ip3}/dot-chi/${id}/inactivate`);
}
