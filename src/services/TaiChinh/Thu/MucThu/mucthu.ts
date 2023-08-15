import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

const url = 'muc-thu';

export async function kichHoatMucThu(id: string) {
	return axios.put(`${ip3}/${url}/${id}/activate`);
}

export async function tatKichHoatMucThu(id: string) {
	return axios.put(`${ip3}/${url}/${id}/inactivate`);
}

export async function getTemplateImportMucThu() {
	return axios.get(`${ip3}/${url}/export/mau-import`, {
		responseType: 'arraybuffer',
	});
}

export async function importMucThu(file: any) {
	const form = new FormData();
	form.append('file', file);
	return axios.post(`${ip3}/${url}/import/xlsx/v2`, form);
}
