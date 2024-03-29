import useInitModel from '@/hooks/useInitModel';
import type { HoiDong } from '@/services/QuyTrinhDong/HoiDong/typings';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<HoiDong.IRecord>('hoi-dong-quy-trinh',undefined,undefined,ipSlink);

	return {
		...objInit,
	};
};
