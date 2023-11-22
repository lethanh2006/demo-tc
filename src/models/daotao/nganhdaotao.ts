import useInitModel from '@/hooks/useInitModel';
import type { NganhDaoTao } from '@/services/DaoTao/Nganh/typing';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<NganhDaoTao.IRecordCoSo>('nganh', undefined, undefined, ipDaoTao, { ma: -1 });

	return {
		...objInit,
	};
};
