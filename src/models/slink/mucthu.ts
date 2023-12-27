import useInitModel from '@/hooks/useInitModel';
import type { MucThuSlink } from '@/services/Slink/MucThu/typing';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<MucThuSlink.IRecord>('tai-chinh-slink/muc-thu', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
