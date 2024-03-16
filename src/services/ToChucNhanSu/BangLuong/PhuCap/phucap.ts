import axios from '@/utils/axios';
import { ipTaiChinh } from '@/utils/ip';

export async function initPhucap(url: string, thang: any, nam: any) {
	return axios.post(`${ipTaiChinh}/${url ?? 'phu-cap-an-trua'}/init/${thang}/${nam}`);
}
export async function initPhucapTangThem(url: string, thang: any, nam: any,mucChi?:any) {
  return axios.post(`${ipTaiChinh}/${url ?? 'phu-cap-an-trua'}/init/${thang}/${nam}/${mucChi}`);
}
