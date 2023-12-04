import useInitModel from '@/hooks/useInitModel';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IBillItem>('bill-item');
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);

	return {
		...objInit,
		visibleThanhToan,
		setVisibleThanhToan,
	};
};
