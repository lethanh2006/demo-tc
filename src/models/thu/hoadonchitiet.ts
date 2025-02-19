import type { TFilter } from '@/components/Table/typing';
import useInitModel from '@/hooks/useInitModel';
import { thongKeTheoKhoanThu } from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IBillItem>('bill-item');
	const { setLoading } = objInit;
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);
	const [xemRutGonChiTiet, setXemRutGonChiTiet] = useState(false);
	const [dataThongKe, setDataThongKe] = useState<HoaDon.TThongKeThu[]>([]);

	const thongKeDashboardModel = async (condition?: HoaDon.TCondition, filters?: TFilter<HoaDon.IBillItem>[]) => {
		setLoading(true);
		try {
			const res = await thongKeTheoKhoanThu(condition, filters);
			setDataThongKe(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		visibleThanhToan,
		xemRutGonChiTiet,
		setXemRutGonChiTiet,
		setVisibleThanhToan,
		dataThongKe,
		thongKeDashboardModel,
	};
};
