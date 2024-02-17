import useInitModel from '@/hooks/useInitModel';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';

export default () => {
	const objInit = useInitModel<DotThu.IUuDaiDot>('uu-dai-thanh-toan/dot-thu');

	return {
		...objInit,
	};
};
