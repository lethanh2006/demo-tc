import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IYKienKeHoachNam>('y-kien-ke-hoach-nam', undefined, undefined, ipSlink);
	return {
		...objInit,
	};
};
