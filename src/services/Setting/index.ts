import axios from '@/utils/axios';
import { ipTaiChinh } from '@/utils/ip';

export async function getByKey(key: string) {
	return axios.get(`${ipTaiChinh}/setting/one`, { params: { condition: { key: key } } });
}
export async function update(id: string, payload: { key: string; value: any }) {
	return axios.put(`${ipTaiChinh}/setting/${id}`, payload);
}
export async function createSetting(payload: { key: string; value: any }) {
	return axios.post(`${ipTaiChinh}/setting`, payload);
}
