import useInitModel from '@/hooks/useInitModel';
import { applyDiscountManual, exportThongKeDotThu, thongKeDotThu } from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import fileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill');
	const { setLoading, formSubmiting, setFormSubmiting, record } = objInit;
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

	const applyDiscountModel = async (payload?: HoaDon.TPostUuDaiHoaDon): Promise<unknown> => {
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

	const exportThongKeDotThuModel = async (condition?: any) => {
		setLoading(true);

		try {
			const res = await exportThongKeDotThu(condition);
			fileDownload(res.data, `Thống kê doanh thu đợt thu - ${record?.dotThu?.tenDot}.xlsx`);
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		thongKeDotThuModel,
		datathongKeDotThu,
		applyDiscountModel,
		exportThongKeDotThuModel,
	};
};
