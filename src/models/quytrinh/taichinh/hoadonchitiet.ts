import useInitModel from '@/hooks/useInitModel';
import { HoaDon } from '@/services/QuyTrinhDong/TaiChinh/HoaDon/typing';
import {ip3, ipTaiChinh} from '@/utils/ip';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IBillItem>('bill-item', undefined, undefined, ip3);
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);

	return {
		...objInit,
		visibleThanhToan,
		setVisibleThanhToan,
	};
};
