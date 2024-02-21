import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IDuToanKinhPhi>('du-toan-kinh-phi', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
