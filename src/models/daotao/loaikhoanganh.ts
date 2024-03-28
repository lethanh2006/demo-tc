import useInitModel from '@/hooks/useInitModel';
import type { KhoaNganh } from '@/services/DaoTao/KhoaNganh/typing';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KhoaNganh.ILoai>('khoa-nganh/loai', undefined, undefined, ipDaoTao);

	return {
		...objInit,
	};
};
