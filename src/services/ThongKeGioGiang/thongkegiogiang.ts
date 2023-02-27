import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

const url = 'odoo-can-bo';

export function getThongKeGioGiangByNam(idNam: number) {
  return axios.get(`${ip3}/${url}/thong-ke-gio-giang/nam-hoc/${idNam}`);
}

export function getThongKeGioGiangChiTiet(idNam: number, idHinhThuc?: number) {
  if(!idHinhThuc) return axios.get(
    `${ip3}/${url}/thong-ke-gio-giang-chi-tiet/nam-hoc/${idNam}`,
  );
  return axios.get(
    `${ip3}/${url}/thong-ke-gio-giang-chi-tiet/nam-hoc/${idNam}?idHinhThuc=${idHinhThuc}`,
  );
}
