import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<NguonKinhPhi.IRecord>('nguon-kinh-phi', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
