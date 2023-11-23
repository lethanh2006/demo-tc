import useInitModel from '@/hooks/useInitModel';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';

export default () => {
	const objInit = useInitModel<HoaDon.IBillItem>('bill-item');

	return {
		...objInit,
	};
};
