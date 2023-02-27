import axios from '@/utils/axios';
import { ip4 } from '@/utils/ip';

export async function getProductPageable(payload: { page: number; limit: number }) {
  return axios.get(`${ip4}/product-external/pageable`, { params: payload });
}

export async function getProductCount() {
  return axios.get(`${ip4}/product-external/count`);
}

export async function getProductCode(code: string) {
  return axios.get(`${ip4}/product-external/code/${code}`);
}

export async function getProductById(id: string) {
  return axios.get(`${ip4}/product-external/${id}`);
}

export async function postProduct(payload: any) {
  return axios.post(`${ip4}/product-external`, payload);
}

export async function putProductArchive(productId: string) {
  return axios.put(`${ip4}/product-external/archive/${productId}`);
}
export async function putProductUnArchive(productId: string) {
  return axios.put(`${ip4}/product-external/unarchive/${productId}`);
}
