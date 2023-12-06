import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IRecord>('uu-dai-thanh-toan');

	return {
		...objInit,
	};
};
