import useInitModel from '@/hooks/useInitModel';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';

export default () => {
	const objInit = useInitModel<DotThu.IUuDaiDot>('khoan-thu');

	return {
		...objInit,
	};
};
