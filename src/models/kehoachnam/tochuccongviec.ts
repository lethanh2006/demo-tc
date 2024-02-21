import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IToChucCongViec>('to-chuc-cong-viec', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
