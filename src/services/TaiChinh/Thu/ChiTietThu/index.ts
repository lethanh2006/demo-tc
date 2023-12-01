import { ip3 } from '@/utils/ip';
import axios from '@/utils/axios';

const url = 'chi-tiet-thu';

export async function putThanhToanThu(payload: any) {
	return axios.put(`${ip3}/${url}/thanh-toan`, payload);
}

export async function exportBienLai(identityCode: string, transactionId: string) {
	return axios.get(`${ip3}/${url}/${identityCode}/giao-dich/${transactionId}/bien-lai/xlsx`, {
		responseType: 'arraybuffer',
	});
}

export async function deleteChiTietThu(ma: string | number) {
	return axios.delete(`${ip3}/${url}/dong/ma/${ma}`);
}

export async function getTemplateImport() {
	return axios.get(`${ip3}/${url}/mau-import`, {
		responseType: 'arraybuffer',
	});
}

export async function importChiTietThu(dot: string, file: any) {
	const form = new FormData();
	form.append('file', file);
	form.append('idDot', dot);
	return axios.post(`${ip3}/${url}/import/xlsx/v2`, form);
}

export async function postTachHoaDonThu() {
	return axios.post(`${ip3}/${url}/tach-hoa-don`);
}

export async function getThongKeKhoanThu() {
	return axios.get(`${ip3}/${url}/thong-ke/khoan-thu`);
}

export async function getExportDoiSoat(thoiGian: string[]) {
	return axios.get(`${ip3}/${url}/doi-soat-noi-bo/from/${thoiGian[0]}/to/${thoiGian[1]}`, {
		responseType: 'arraybuffer',
	});
}
export async function getTraCuuDoiSoat(file: any) {
	const files = file?.file?.fileList?.[0]?.originFileObj;
	const form = new FormData();
	form.append('file', files);
	return axios.post(`${ip3}/${url}/doi-soat-ngan-hang/tra-soat`, form, {
		responseType: 'arraybuffer',
	});
}
export async function exportBienLaiPreview(identityCode: string, data: any) {
	return axios.post(
		`${ip3}/${url}/public/${identityCode}/giao-dich/preview/bien-lai.pdf`,
		{ chiTietGiaoDich: data },
		{
			responseType: 'arraybuffer',
		},
	);
}

export const thongKeTheoHinhThucThanhToan = (payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/transaction/thong-ke/hinh-thuc-thanh-toan`, { params: payload });
};

export const thongKeTheoKhoanThu = (payload?: { condition?: any; filters?: string[] }) => {
	return axios.get(`${ip3}/bill-item/thong-ke/khoan-thu`, { params: payload });
};
