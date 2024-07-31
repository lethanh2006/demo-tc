import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

export async function exportBalance() {
	return axios.get(`${ip3}/transaction/export/balance`, {
		responseType: 'arraybuffer',
	});
}

export async function hoanTienSinhVien(payLoad: any) {
	return axios.post(`${ip3}/transaction/admin/withdraw/user`, payLoad);
}

export async function hoanTienManySinhVien(payLoad: any) {
	return axios.post(`${ip3}/transaction/admin/withdraw/many`, payLoad);
}

export async function importSoDuSinhVien(payload: { file: Blob }) {
	const form = new FormData();
	form.append('file', payload.file);
	return axios.post(`${ip3}/transaction/admin/withdraw/user/import`, form);
}

export async function kemTraSoSuSinhVien(payload: { file: Blob }) {
	const form = new FormData();
	form.append('file', payload.file);
	return axios.post(`${ip3}/transaction/export/balance/file`, form, {
		responseType: 'arraybuffer',
	});
}
