import useInitModel from '@/hooks/useInitModel';
import {
	applyDiscountManual,
	capNhatHoaDonDienTu,
	capNhatTrangThaiCallback,
	exportThongKeDotThu,
	huyHoaDon,
	importCloseBill,
	kiemTraCongNoSinhVien,
	phatHanhHoaDon,
	thongKeDotThu,
	thongKeHoaDonDienTu,
	thongKeKhoaNganhDotThu,
} from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import dayjs from '@/utils/dayjs';
import { getFilenameHeader } from '@/utils/utils';
import { message } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<HoaDon.IRecord>('bill');
	const { setLoading, formSubmiting, setFormSubmiting } = objInit;
	const [datathongKeDotThu, setDataThongKeDotThu] = useState<HoaDon.TThongKeThu>();
	const [dataKhoaNganhDotThu, setDataKhoaNganhDotThu] = useState<HoaDon.TKhoaNganhDotThu[]>([]);
	const [dataThongKe, setDataThongKe] = useState<HoaDon.IThongKeHoaDonDienTu>();
	// Hóa đơn điện tử
	const [loadingThongKe, setLoadingThongKe] = useState<boolean>(false);
	const [typeHoaDienDienTu, setTypeHoaDienDienTu] = useState<'hoan-thanh' | 'doi-soat'>('doi-soat');
	const [currentDate, setCurrentDate] = useState(dayjs().toISOString());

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

	const phatHanhHoaDonModel = async (
		payload: {
			listId?: string[] | null;
			idDotThu?: string;
			ngayHienTai?: string;
			ngayDoiSoat?: string;
		},
		getData?: () => void,
	): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const finalPayload = { ...payload, xuat: true };

			const res = await phatHanhHoaDon(finalPayload);
			message.success('Thao tác thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	/** Thống kê hóa đơn điện tử */
	const thongKeHoaDonModel = async (condition: Partial<HoaDon.IRecord>, date: string) => {
		setLoadingThongKe(true);

		try {
			if (typeHoaDienDienTu === 'doi-soat') condition.ngayDoiSoat = dayjs(date).format('DD-MM-YYYY');
			else condition.ngayHienTai = dayjs(date).startOf('D').toISOString();
			const res = await thongKeHoaDonDienTu({ condition });
			setDataThongKe(res.data?.data);
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoadingThongKe(false);
		}
	};

	/**
	 * Cập nhật thông tin hóa đơn theo ngày hoàn thành phiếu thu / ngày đối soát giao dịch
	 * @param ngay format: `DD-MM-YYYY`
	 * @param theoNgayDoiSoat Theo ngày đối soát?
	 * @returns
	 */
	const capNhatHoaDonModel = async (ngay: string, theoNgayDoiSoat?: boolean) => {
		if (formSubmiting) return Promise.reject('Form submiting');
		setFormSubmiting(true);

		try {
			const res = await capNhatHoaDonDienTu(ngay, theoNgayDoiSoat ? { theoNgayDoiSoat: '1' } : undefined);
			message.success('Cập nhật thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const capNhatTrangThaiCallbackModel = async (type: 'bill' | 'dot', id: string): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await capNhatTrangThaiCallback(type, id);

			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		typeHoaDienDienTu,
		setTypeHoaDienDienTu,
		currentDate,
		setCurrentDate,
		loadingThongKe,
		dataThongKe,
		thongKeDotThuModel,
		datathongKeDotThu,
		applyDiscountModel,
		thongKeKhoaNganhDotThuModel,
		exportThongKeDotThuModel,
		dataKhoaNganhDotThu,
		dongHoaDonModel,
		importCloseBillModel,
		kiemTraCongNoSinhVienModel,
		phatHanhHoaDonModel,
		thongKeHoaDonModel,
		capNhatHoaDonModel,
		capNhatTrangThaiCallbackModel,
	};
};
