import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

const url = 'thac-mac-diem';

export async function adminGetPageable(payload: {
  page: number;
  limit: number;
  condition?: any;
  idHinhThuc?: number;
}) {
  return axios.get(`${ip3}/${url}/pageable`, { params: payload });
}

export async function sinhVienGetPageable(payload: {
  page: number;
  limit: number;
  condition?: any;
}) {
  return axios.get(`${ip3}/${url}/me/pageable`, { params: payload });
}

export async function sinhVienPostThacMacDiem(payload: {
  kyHocId: number;
  hocPhanId: number;
  noiDung: string;
  urlDinhKem: string;
}) {
  return axios.post(`${ip3}/${url}`, payload);
}

export async function adminTraLoiThacMac(idThacMac: string, payload: { noiDungDuyet: string }) {
  return axios.post(`${ip3}/${url}/${idThacMac}/tra-loi`, payload);
}
export async function exportThacMacDiem(payload: { condition: string }) {
  return axios.get(`${ip3}/thac-mac-diem/export`, { params: payload, responseType: 'arraybuffer' });
}
export async function templateThacMacDiem() {
  return axios.get(`${ip3}/thac-mac-diem/import/template`, { responseType: 'arraybuffer' });
}
export async function importThacMacDiem(file: any) {
  const form = new FormData();
  form.append('file', file);
  return axios.post(`${ip3}/thac-mac-diem/import`, form);
}
export async function getDanhSachHocPhan(idHinhThuc: number) {
  return axios.get(`${ip3}/odoo-ky-hoc/all`, { params: {idHinhThuc:idHinhThuc,kyHocOrder:true}  });
}
