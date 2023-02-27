/* eslint-disable no-param-reassign */
import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

export async function getThongKe(
  idDot: string,
  payload: { page: number; limit: number; condition?: any },
) {
  return axios.get(`${ip3}/danh-gia-giang-vien/thong-ke/pageable/dot-danh-gia/${idDot}`, {
    params: payload,
  });
}

export async function getCauTraLoiText(payload: {
  page: number;
  limit: number;
  maGv: string;
  position: number;
  idDot?: string;
  maHocPhan: string;
}) {
  const { idDot } = payload;
  delete payload.idDot;
  return axios.get(`${ip3}/danh-gia-giang-vien/cau-tra-loi-text/pageable/dot/${idDot}`, {
    params: payload,
  });
}
