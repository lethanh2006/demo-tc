import useInitModel from '@/hooks/useInitModel';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<MucThuHocPhi.IHocPhiNhuCau>('muc-thu-nam-hoc', undefined, undefined, ipDaoTao);

	return {
		...objInit,
	};
};
