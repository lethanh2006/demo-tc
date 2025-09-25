import axios from '@/utils/axios';
import { ipSlink } from '@/utils/ip';
import { buildFormData } from '@/utils/utils';

export async function postYeuCauKeHoachNam(payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-nam/many-yeu-cau`, payLoad);
}

export async function duyetKeHoachNam(idKeHoach: string, payLoad: any) {
	return axios.put(`${ipSlink}/ke-hoach-nam/${idKeHoach}/phong-tai-chinh/duyet`, payLoad);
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
	return axios.post(`${ipSlink}/ke-hoach-hoat-dong-nam/${keHoachHoatDongId}/phong-tai-chinh/duyet`, payLoad);
}

export async function putKeHoachNamHoatDong(idKeHoachHoatDong: string, payLoad: any) {
	return axios.put(`${ipSlink}/ke-hoach-hoat-dong-nam/${idKeHoachHoatDong}/ke-hoach-nam`, payLoad);
}

export async function ghiChuTaiChinh(keHoachHoatDongId: string, payLoad: any) {
	return axios.post(`${ipSlink}/ke-hoach-hoat-dong-nam/${keHoachHoatDongId}/phong-tai-chinh/ghi-chu`, payLoad);
}

export async function exportKeHoachHoatDong(idKeHoachHoatDong: string) {
	return axios.get(`${ipSlink}/ke-hoach-hoat-dong-nam/${idKeHoachHoatDong}/phong-tai-chinh/export`, {
		responseType: 'arraybuffer',
	});
}
export async function exportDuToanKinhPhi(idKeHoachHoatDong: string) {
	return axios.get(`${ipSlink}/du-toan-kinh-phi/ke-hoach-hoat-dong/${idKeHoachHoatDong}/export`, {
		responseType: 'arraybuffer',
	});
}

export async function postManyDuToan(keHoachHoatDongId: string, payLoad: any) {
	return axios.post(`${ipSlink}/du-toan-kinh-phi/many/ke-hoach-hoat-dong/${keHoachHoatDongId}`, payLoad);
}

export async function putGhiChuDuToanKinhPhi(idDuToanKinhPhi: string, payLoad: any) {
	return axios.put(`${ipSlink}/du-toan-kinh-phi/${idDuToanKinhPhi}/duyet`, payLoad);
}

export async function getThongKeTaiChinhKHHĐ(payload?: { condition?: any; filters?: any[] }) {
	return axios.get(`${ipSlink}/ke-hoach-hoat-dong-nam/thong-ke/tai-chinh`, { params: payload });
}

export async function dieuPhoiLanhLaoDuyet(idKHHĐ: string, payLoad: any) {
	return axios.put(`${ipSlink}/du-toan-kinh-phi/ke-hoach-hoat-dong/${idKHHĐ}/dieu-phoi`, payLoad);
}

export async function xacNhanXuLyKHHĐ(idKHHĐ: string, payLoad: any) {
	return axios.put(`${ipSlink}/du-toan-kinh-phi/ke-hoach-hoat-dong/${idKHHĐ}/xac-nhan`, payLoad);
}

//Thống kê trạng thái dự toán theo đợt kế hoạch năm
export async function thongKeTrangThaiKinhPhi(idDot: string) {
	return axios.get(`${ipSlink}/du-toan-kinh-phi/dot/${idDot}/thong-ke`);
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

export async function thongKeKeHoachNamTungNam(nam: number) {
	return axios.get(`${ipSlink}/ke-hoach-nam/thong-ke/ke-hoach-hoat-dong/nam/${nam}`);
}
