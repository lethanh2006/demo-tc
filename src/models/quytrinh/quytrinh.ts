import useInitModel from '@/hooks/useInitModel';
import type { QuyTrinh } from '@/services/QuyTrinhDong/typings';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<QuyTrinh.IRecord>('quy-trinh-dong/user', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
