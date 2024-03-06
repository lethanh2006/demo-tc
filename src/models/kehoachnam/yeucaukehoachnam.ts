import useInitModel from '@/hooks/useInitModel';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IYeuCauKeHoachNam>('yeu-cau-ke-hoach-nam', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
