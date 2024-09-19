import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<Tag.IRecord>('tag', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
