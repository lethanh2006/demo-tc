import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';
import { type ThongKeTaiChinh } from './typing';

const url = 'thong-ke';

export async function getThongKeThu(params: ThongKeTaiChinh.TFilterBaoCao) {
  return axios.get(`${ip3}/${url}/bang/thu`, { params });
}

export async function getThongKeThuDichVu(params: ThongKeTaiChinh.TFilterBaoCao) {
  return axios.get(`${ip3}/${url}/bang/thu/dich-vu`, { params });
}

export async function getThongKeThuTrangThai(params: ThongKeTaiChinh.TFilterBaoCao) {
  return axios.get(`${ip3}/${url}/bang/thu/trang-thai`, { params });
}

export async function getTongHopThu(params: ThongKeTaiChinh.TFilterBaoCao) {
  return axios.get(`${ip3}/${url}/tong-hop/thu/giao-dich`, { params });
}

export async function getExportThongKeThu(params: ThongKeTaiChinh.TFilterBaoCao) {
  return axios.get(`${ip3}/${url}/excel/thu/giao-dich`, { params, responseType: 'arraybuffer' });
}
