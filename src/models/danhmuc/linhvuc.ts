import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<LinhVuc.IRecord>('linh-vuc', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
