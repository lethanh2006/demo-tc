import useInitModel from '@/hooks/useInitModel';
import { HoaDon } from '@/services/QuyTrinhDong/TaiChinh/HoaDon/typing';
import {ip3, ipTaiChinh} from '@/utils/ip';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill', undefined, undefined, ip3);
	const { getModel: getModelOrigin } = objInit;

	const getModel = async (condition?: Partial<HoaDon.IRecord>): Promise<HoaDon.IRecord[]> =>
		getModelOrigin(condition, undefined, undefined, undefined, undefined, 'me/pageable');

	return {
		...objInit,
		getModel,
	};
};
