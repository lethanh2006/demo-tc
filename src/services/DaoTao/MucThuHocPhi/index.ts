import axios from '@/utils/axios';
import { ipDaoTao } from '@/utils/ip';

export async function khoiTaoMucThuHocPhi(maNamHoc: string) {
	return axios.post(`${ipDaoTao}/muc-thu-hoc-phi/nam-hoc/${maNamHoc}/khoi-tao`);
}

export async function putManyMucThuHocPhi(maNamHoc: string, payload: any) {
	return axios.put(`${ipDaoTao}/muc-thu-hoc-phi/nam-hoc/${maNamHoc}`, payload);
}
