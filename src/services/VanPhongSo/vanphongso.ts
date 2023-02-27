import axios from '@/utils/axios';
import { ETrangThaiDonVps } from '@/utils/constants';
import { ip3 } from '@/utils/ip';

export async function getCsvcTheoLoai(payload: {
  loaiCsvc: string;
  page: number;
  limit: number;
  condition: any;
}) {
  const { loaiCsvc, page, limit, condition } = payload;
  return axios.get(`${ip3}/quan-ly-co-so-vat-chat/${loaiCsvc}/all`, {
    params: { page, limit, condition },
  });
}

export async function getCsvcById(id: string) {
  return axios.get(`${ip3}/quan-ly-co-so-vat-chat/${id}`);
}

export async function postCsvc(payload: any) {
  return axios.post(`${ip3}/quan-ly-co-so-vat-chat`, payload);
}

export async function getAllDonVPS() {
  return axios.get(`${ip3}/don-dvmc/vps/dich-vu/all`);
}

export async function getXeKhaDung(payload: {
  thoiGianBd: string;
  thoiGianKt: string;
  loaiXe: string;
}) {
  return axios.post(`${ip3}/thong-tin-muon-xe/xe/all/kha-dung`, payload);
}

export async function getAllPhongKhaDung(payload: any) {
  return axios.post(`${ip3}/thong-tin-muon-phong/phong/all/kha-dung`, payload);
}

export async function getThongTinMuonXe(payload: { page: number; limit: number; condition: any }) {
  return axios.get(`${ip3}/thong-tin-muon-xe`, { params: payload });
}

export async function getMeThongTinMuonXe(payload: {
  page: number;
  limit: number;
  condition: any;
}) {
  return axios.get(`${ip3}/thong-tin-muon-xe/me`, { params: payload });
}

export async function putTrangThaiDonMuonXe(payload: { trangThai: ETrangThaiDonVps; id: string }) {
  return axios.put(`${ip3}/thong-tin-muon-xe/${payload?.id}/trang-thai-muon-xe`, {
    trangThai: payload?.trangThai,
  });
}

export async function putMeHuyMuonXe(payload: { trangThai: ETrangThaiDonVps; id: string }) {
  return axios.put(`${ip3}/thong-tin-muon-xe/${payload?.id}/me-huy-muon-xe`, {
    trangThai: payload?.trangThai,
  });
}
