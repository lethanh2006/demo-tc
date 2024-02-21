import { ip3 } from '@/utils/ip';
import axios from 'axios';

export async function postYeuCauKeHoachNam(payLoad: any) {
	return axios.post(`${ip3}/ke-hoach-nam/many-yeu-cau`, payLoad);
}

export async function duyetKeHoachNam(payLoad: any) {
	return axios.put(`${ip3}/ke-hoach-nam/gui-ban-giam-doc`, payLoad);
}

export async function exportKeHoachNam(idDot: string, type: 'Word' | 'Excel') {
	return axios.get(`${ip3}/ke-hoach-nam/dot/${idDot}/export?mode=${type}`, {
		responseType: 'arraybuffer',
	});
}

export async function postKeHoachHoatDong(payLoad: any) {
	return axios.post(`${ip3}/ke-hoach-hoat-dong-nam/danh-sach-cong-viec`, payLoad);
}
