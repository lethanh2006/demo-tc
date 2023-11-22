import useInitModel from '@/hooks/useInitModel';
import type { KhoaNganh } from '@/services/DaoTao/KhoaNganh/typing';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KhoaNganh.IRecord>('khoa-nganh', undefined, undefined, ipDaoTao, { ma: -1 });

	return {
		...objInit,
	};
};
