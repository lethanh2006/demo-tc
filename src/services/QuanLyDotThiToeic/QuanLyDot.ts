import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';
import { String } from 'lodash';

export async function getDotDangKyThiToeic(payload: { page: number; limit: number }) {
  return axios.get(`${ip3}/dot-dang-ky-thi-toeic`, { params: payload });
}

export async function getDotDangKyThiToeicById(id: string) {
  return axios.get(`${ip3}/dot-dang-ky-thi-toeic/${id}`);
}

export async function getDotDangKyThiToeicTheoTime(from: string, to: string) {
  return axios.get(`${ip3}/dot-dang-ky-thi-toeic/from/${from}/to/${to}`);
}

export async function postDotDangKyThiToeic(payload: any) {
  return axios.post(`${ip3}/dot-dang-ky-thi-toeic`, payload);
}

export async function putDotDangKyThiToeic(id: string, payload: any) {
  return axios.put(`${ip3}/dot-dang-ky-thi-toeic/${id}`, payload);
}

export async function deleteDotDangKyThiToeic(id: String) {
  return axios.delete(`${ip3}/dot-dang-ky-thi-toeic/${id}`);
}
