import useInitModel from '@/hooks/useInitModel';
import { thongKeTheoKhoanThu } from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IBillItem>('bill-item');
	const { setLoading } = objInit;
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);
	const [dataThongKe, setDataThongKe] = useState<HoaDon.TThongKeThu[]>([]);

	const thongKeDashboardModel = async (payload?: { condition?: any; filters?: string[] }) => {
		setLoading(true);
		try {
			const res = await thongKeTheoKhoanThu(payload);
			setDataThongKe(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		visibleThanhToan,
		setVisibleThanhToan,
		dataThongKe,
		thongKeDashboardModel,
	};
};
