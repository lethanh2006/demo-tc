import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IUuDaiUser>('uu-dai-thanh-toan/user');
	const { getAllModel } = objInit;

	const getUuDaiByBillModel = (billIdentityCode: string): Promise<UuDaiThanhToan.IUuDaiUser[]> =>
		getAllModel(true, undefined, undefined, undefined, `available/bill/${billIdentityCode}/many`);

	return {
		...objInit,
		getUuDaiByBillModel,
	};
};
