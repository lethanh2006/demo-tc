import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';

export default () => {
	const objInit = useInitModel<BangLuongPhaseSecond.IRecord>('bang-luong-dot-hai', undefined, undefined, ipTaiChinh);

	return {
		...objInit,
	};
};
