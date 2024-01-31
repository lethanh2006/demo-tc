import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KyTucXa.IToaNha>('toa-nha-ktx', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
