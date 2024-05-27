import axios from '@/utils/axios';
import { ipTaiChinh } from '@/utils/ip';

export async function handleInitData(nam: any, mucChi: number) {
	return axios.post(`${ipTaiChinh}/thong-tin-quyet-toan/init/${nam}/${mucChi}`);
}

export async function handleGetTrangThaiQuyTrinh(nam: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/trang-thai-truy-linh/${nam}`);
}

export async function updateTrangThaiQuyetToan(nam: any, payload: any) {
	return axios.put(`${ipTaiChinh}/bang-luong/trang-thai-truy-linh/${nam}`, {
		...payload,
	});
}

export async function handleDownloadMau(url: string, payload: any) {
	return axios.get(`${ipTaiChinh}/bang-luong/export/${url}`, { responseType: 'arraybuffer', params: { ...payload } });
}
