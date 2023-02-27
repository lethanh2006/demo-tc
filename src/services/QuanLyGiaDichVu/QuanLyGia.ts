import axios from '@/utils/axios';
import { ip4 } from '@/utils/ip';

export async function getPricePageable(payload: { page: number; limit: number; cond: any }) {
  return axios.get(`${ip4}/price-external/pageable`, { params: payload });
}

export async function getPriceById(
  id: string,
  payload: { page: number; limit: number; condition: any },
) {
  return axios.get(`${ip4}/price-external/${id}`, { params: payload });
}

export async function postPrice(payload: any) {
  return axios.post(`${ip4}/price-external`, payload);
}

export async function putPriceArchive(priceId: string) {
  return axios.put(`${ip4}/price-external/archive/${priceId}`);
}

export async function putPriceUnArchive(priceId: string) {
  return axios.put(`${ip4}/price-external/unarchive/${priceId}`);
}
