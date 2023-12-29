import useInitModel from '@/hooks/useInitModel';
import { thongKeDotThu } from '@/services/TaiChinh/Thu/HoaDon';

import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill');
	const { setLoading } = objInit;
	const [datathongKeDotThu, setDataThongKeDotThu] = useState<HoaDon.TThongKeThu>();

	const thongKeDotThuModel = async (idDotThu: string, payload?: { condition?: any; filters?: string[] }) => {
		setLoading(true);
		try {
			const res = await thongKeDotThu(idDotThu, payload);
			setDataThongKeDotThu(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		thongKeDotThuModel,
		datathongKeDotThu,
	};
};
