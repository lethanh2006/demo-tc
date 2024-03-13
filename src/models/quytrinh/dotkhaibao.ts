import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<any>('dot-quy-trinh-dong',undefined,undefined,ipSlink);

	return {
		...objInit,
	};
};
