import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<VanBan.IRecord>('van-ban', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
