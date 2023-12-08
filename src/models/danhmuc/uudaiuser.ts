import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IUuDaiUser>('uu-dai-thanh-toan/user');

	return {
		...objInit,
	};
};
