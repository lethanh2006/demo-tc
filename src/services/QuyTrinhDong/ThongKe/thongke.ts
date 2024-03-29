import axios from 'axios';
import {ipSlink} from '@/utils/ip';

export const thongKeDon = (
	loaiXuLyDon: string,
	payload?: { quyTrinhId?: string; startDate?: string; endDate?: string },
) => axios.get(`${ipSlink}/thong-ke-quy-trinh-dong/so-luong-don/${loaiXuLyDon}`, { params: { ...payload } });

export const thongKeDonQuaHan = (loaiXuLyDon: string, loaiThongKeQuaHan: string) =>
	axios.get(`${ipSlink}/thong-ke-quy-trinh-dong/so-luong-don/qua-han/${loaiXuLyDon}/${loaiThongKeQuaHan}`);

export const chiTietDonQuaHan = (loaiXuLyDon: string, quyTrinhId: string) =>
	axios.get(`${ipSlink}/thong-ke-quy-trinh-dong/so-luong-don/qua-han/${loaiXuLyDon}/quy-trinh/${quyTrinhId}`);

export const getDataThongKeJson = (idThongKe: string, payload: { filters: any }) => {
	return axios.get(`${ipSlink}/thong-ke-quy-trinh-dong/${idThongKe}/execute/raw`, { params: payload });
};

export const getDataThongKeExcel = (payload?: { thongKeQuyTrinhDongIds?: string[]; start?: string; end?: string }) => {
	return axios.post(`${ipSlink}/thong-ke-quy-trinh-dong/execute/excel`, payload, { responseType: 'arraybuffer' });
};

export const thongKeDonTheoBuoc = (idQuyTrinh: string) =>
	axios.get(`${ipSlink}/thong-ke-quy-trinh-dong/general/quy-trinh/${idQuyTrinh}`);
