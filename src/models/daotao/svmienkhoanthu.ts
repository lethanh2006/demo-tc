import useInitModel from '@/hooks/useInitModel';
import type { SvMienKhoanThu } from '@/services/DaoTao/SvMienKhoanThu/typing';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<SvMienKhoanThu.IRecord>('sv-mien-khoan-thu', undefined, undefined, ipDaoTao);

	return {
		...objInit,
	};
};
