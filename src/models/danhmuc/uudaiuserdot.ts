import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IUuDaiUserDotThu>('uu-dai-thanh-toan/user-dot-thu');

	return {
		...objInit,
	};
};
