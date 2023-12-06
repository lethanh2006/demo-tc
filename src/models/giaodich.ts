import useInitModel from '@/hooks/useInitModel';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';

export default () => {
	const objInit = useInitModel<GiaoDich.IRecord>('transaction');
	return {
		...objInit,
	};
};
