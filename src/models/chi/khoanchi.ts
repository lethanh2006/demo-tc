import useInitModel from '@/hooks/useInitModel';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';

export default () => {
	const objInit = useInitModel<KhoanChi.IRecord>('khoan-chi');

	return {
		...objInit,
	};
};
