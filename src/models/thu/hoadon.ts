import useInitModel from '@/hooks/useInitModel';
import { applyDiscountManual, thongKeDotThu } from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill');
	const { setLoading, formSubmiting, setFormSubmiting } = objInit;
	const [datathongKeDotThu, setDataThongKeDotThu] = useState<HoaDon.TThongKeThu>();

	const thongKeDotThuModel = async (
		idDotThu: string,
		condition?: Partial<Pick<HoaDon.IRecord, 'userMaKhoaSinhVien' | 'userMaNganh'>>,
	) => {
		setLoading(true);
		try {
			const res = await thongKeDotThu(idDotThu, condition);
			setDataThongKeDotThu(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	const applyDiscountModel = async (payload?: { maUuDaiList: string[]; identityCode: string }): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('Form submiting');
		setFormSubmiting(true);

		try {
			const res = await applyDiscountManual(payload);
			return res?.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		thongKeDotThuModel,
		datathongKeDotThu,
		applyDiscountModel,
	};
};
