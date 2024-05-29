import useInitModel from '@/hooks/useInitModel';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IYKienDuToanKinhPhi>(
		'y-kien-du-toan-kinh-phi',
		undefined,
		undefined,
		ipSlink,
	);

	return {
		...objInit,
	};
};
