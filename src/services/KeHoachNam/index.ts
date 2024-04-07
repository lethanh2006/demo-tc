import { ipSlink } from '@/utils/ip';
import { buildFormData } from '@/utils/utils';
import axios from 'axios';

export async function postYeuCauKeHoachNam(payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-nam/many-yeu-cau`, payLoad);
}

export async function duyetKeHoachNam(payLoad: any) {
	return axios.put(`${ipSlink}/ke-hoach-nam/gui-ban-giam-doc`, payLoad);
}

export async function exportKeHoachNam(idDot: string, type: 'Word' | 'Excel') {
	return axios.get(`${ipSlink}/ke-hoach-nam/dot/${idDot}/export?mode=${type}`, {
		responseType: 'arraybuffer',
	});
}

export async function postKeHoachHoatDong(payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-hoat-dong-nam/danh-sach-cong-viec`, payLoad);
}

export async function duyetKeHoachHoatDong(keHoachHoatDongId: string, payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-hoat-dong-nam/${keHoachHoatDongId}/duyet`, payLoad);
}

export async function putKeHoachNamHoatDong(idKeHoachHoatDong: string, payLoad: any) {
	return axios.put(`${ipSlink}/ke-hoach-hoat-dong-nam/${idKeHoachHoatDong}/ke-hoach-nam`, payLoad);
}

export async function ghiChuTaiChinh(keHoachHoatDongId: string, payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-hoat-dong-nam/${keHoachHoatDongId}/phong-tai-chinh/ghi-chu`, payLoad);
}

//Dự toán kinh phí
export async function taiBieuMauImportDuToanKinhPhi() {
	return axios.get(`${ipSlink}/du-toan-kinh-phi/import/template/xlsx`, {
		responseType: 'arraybuffer',
	});
}

export async function importToChucDuToan(payload: any) {
	const formData = buildFormData(payload);
	return axios.post(`${ipSlink}/du-toan-kinh-phi/danh-sach-du-toan-kinh-phi`, formData);
}
