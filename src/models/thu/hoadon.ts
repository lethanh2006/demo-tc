import useInitModel from '@/hooks/useInitModel';
import {
	applyDiscountManual,
	exportThongKeDotThu,
	huyHoaDon,
	importCloseBill,
	kiemTraCongNoSinhVien,
	thongKeDotThu,
	thongKeKhoaNganhDotThu,
} from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { getFilenameHeader } from '@/utils/utils';
import { message } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill');
	const { setLoading, formSubmiting, setFormSubmiting } = objInit;
	const [datathongKeDotThu, setDataThongKeDotThu] = useState<HoaDon.TThongKeThu>();
	const [dataKhoaNganhDotThu, setDataKhoaNganhDotThu] = useState<HoaDon.TKhoaNganhDotThu[]>([]);

	const thongKeDotThuModel = async (idDotThu: string, condition?: HoaDon.TCondition): Promise<HoaDon.TThongKeThu> => {
		setLoading(true);
		try {
			const res = await thongKeDotThu(idDotThu, condition);
			setDataThongKeDotThu(res?.data?.data ?? []);
			return res.data?.data;
		} catch (er) {
			return Promise.reject(er);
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

	const thongKeKhoaNganhDotThuModel = async (idDotThu: string): Promise<HoaDon.TKhoaNganhDotThu[]> => {
		// setLoading(true);
		try {
			const res = await thongKeKhoaNganhDotThu({ idDotThu });
			setDataKhoaNganhDotThu(res?.data?.data ?? []);
			return res.data?.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			// setLoading(false);
		}
	};

	const exportThongKeDotThuModel = async (condition?: HoaDon.TCondition, tenDot?: string) => {
		setLoading(true);

		try {
			const res = await exportThongKeDotThu(condition);
			fileDownload(res.data, `Thống kê đợt thu - ${tenDot ?? ''}.xlsx`);
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	const dongHoaDonModel = async (billId: string, payLoad: Partial<HoaDon.IRecord>): Promise<HoaDon.IRecord> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await huyHoaDon(billId, payLoad);
			message.success('Đóng thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const importCloseBillModel = async (payload: any, getData?: () => void): Promise<any> => {
		if (formSubmiting) return Promise.reject('form submitting');
		setFormSubmiting(true);
		try {
			const response = await importCloseBill(payload);

			if (getData) getData();
			return response?.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	const kiemTraCongNoSinhVienModel = async (file: any): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await kiemTraCongNoSinhVien(file);
			fileDownload(res.data, getFilenameHeader(res));

			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		thongKeDotThuModel,
		datathongKeDotThu,
		applyDiscountModel,
		thongKeKhoaNganhDotThuModel,
		exportThongKeDotThuModel,
		dataKhoaNganhDotThu,
		dongHoaDonModel,
		importCloseBillModel,
		kiemTraCongNoSinhVienModel,
	};
};
