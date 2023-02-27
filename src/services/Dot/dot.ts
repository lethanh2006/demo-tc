import type { EThoiGianDot } from '@/utils/constants';
import { ip3 } from '@/utils/ip';
import axios from 'axios';

export async function kichHoatDot(idDot: string) {
  return axios.put(`${ip3}/dot/${idDot}/kich-hoat`);
}

export async function checkUnfinished(condition?: any) {
  return axios.get(`${ip3}/dot/exist/unfinished`, { params: { condition } });
}

export const getDotMe = (payload: {
  thoiGian: EThoiGianDot;
  condition?: any;
  page: number;
  limit: number;
  sort?: any;
}) => {
  return axios.get(`${ip3}/dot/me/pageable`, {
    params: { ...payload, sort: { ...(payload?.sort ?? {}), createdAt: -1 } },
  });
};
