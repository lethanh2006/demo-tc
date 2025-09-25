import axios from '@/utils/axios';
import { ip3 } from '@/utils/ip';

const url = 'khoan-thu';

export const exportTemplateImportKhoanThu = () =>
	axios.get(`${ip3}/${url}/export/template/nguon-thu`, { responseType: 'arraybuffer' });

export const importKhoanThu = (idNguonThu: string, file: any) => {
	const form = new FormData();
	form.append('file', file);
	form.append('idNguonThu', idNguonThu);
	return axios.post(`${ip3}/${url}/import/nguon/${idNguonThu}`, form);
};
