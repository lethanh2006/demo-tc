import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IUuDaiUserBill>('uu-dai-thanh-toan/user-bill');
	const { getAllModel } = objInit;

	const getUuDaiHoaDonModel = async (billIdentityCode?: string): Promise<UuDaiThanhToan.IUuDaiUserBill[]> => {
		if (billIdentityCode) {
			return getAllModel(undefined, undefined, undefined, undefined, `bill/${billIdentityCode}/many`);
		} else {
			return [];
		}
	};

	return {
		...objInit,
		getUuDaiHoaDonModel,
	};
};
