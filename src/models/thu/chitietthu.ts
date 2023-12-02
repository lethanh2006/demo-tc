import useInitModel from '@/hooks/useInitModel';
import {
	deleteChiTietThu,
	importChiTietThu,
	putThanhToanThu,
	thongKeTheoHinhThucThanhToan,
	thongKeTheoKhoanThu,
} from '@/services/TaiChinh/Thu/ChiTietThu';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import type { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<ChiTietThu.Record>('chi-tiet-thu');
	const { setLoading, setVisibleForm, formSubmiting, setFormSubmiting, getModel } = objInit;
	const [dataImport, setDataImport] = useState<ChiTietThu.IDataImport>();
	const [visibleFormThanhToan, setVisibleFormThanhToan] = useState<boolean>(false);
	const [dataThongKeTheoHinhThucThanhToan, setDataThongKeTheoHinhThucThanhToan] = useState<
		{ _id: string; paymentType: ELoaiThanhToan; count: number }[]
	>([]);

	const [dataThongKeTheoKhoanThu, setDataThongKeTheoKhoanThu] = useState<
		{ maKhoanThu: string; totalAmountPaid: number; totalAmountDue: number; totalAmountRemaining: number }[]
	>([]);

	const putThanhToanThuModel = async (
		payload: {
			amountPaid: number;
			maChiTietThu: string | undefined;
			chiTietGiaoDich: { priceId: string; amountPaid: number }[];
			transactionDate: string | undefined;
		},
		setVisible?: boolean,
	) => {
		try {
			setLoading(true);
			const res = await putThanhToanThu(payload);
			message.success('Lưu thành công');
			getModel();
			if (setVisible !== false) setVisibleForm(false);
			return res.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};
	const deleteChiTietThuModel = async (ma: string) => {
		try {
			setLoading(true);
			await deleteChiTietThu(ma);
			message.success('Xóa thành công');
		} catch (err) {
		} finally {
			setLoading(false);
		}
	};

	const importChiTietThuModel = async (dot: string, file: any) => {
		if (formSubmiting) return;
		setFormSubmiting(true);
		try {
			const res = await importChiTietThu(dot, file);
			setDataImport(res.data?.data);
			message.success('Đã xử lý dữ liệu');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeTheoHinhThucThanhToanModel = async (payload?: { condition?: any; filters?: string[] }) => {
		setLoading(true);
		const res = await thongKeTheoHinhThucThanhToan(payload);
		setDataThongKeTheoHinhThucThanhToan(res?.data?.data ?? []);
		setLoading(false);
	};

	const thongKeTheoKhoanThuModel = async (payload?: { condition?: any; filters?: string[] }) => {
		setLoading(true);
		const res = await thongKeTheoKhoanThu(payload);
		setDataThongKeTheoKhoanThu(res?.data?.data ?? []);
		setLoading(false);
	};

	return {
		dataThongKeTheoHinhThucThanhToan,
		dataThongKeTheoKhoanThu,
		thongKeTheoHinhThucThanhToanModel,
		thongKeTheoKhoanThuModel,
		putThanhToanThuModel,
		deleteChiTietThuModel,
		importChiTietThuModel,
		visibleFormThanhToan,
		setVisibleFormThanhToan,
		dataImport,
		setDataImport,
		...objInit,
	};
};
