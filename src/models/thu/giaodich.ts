import useInitModel from '@/hooks/useInitModel';
import {
	chuyenVienThanhToan,
	getSoDuViSinhVien,
	thongKeSoLuongGiaoDich,
	thongKeTheoHinhThucThanhToan,
} from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<GiaoDich.IRecord>('transaction');
	const [soDuVi, setSoDuVi] = useState<number>(0);
	const [dataThongKe, setDataThongKe] = useState<GiaoDich.IThongKeHinhThucThanhToan[]>([]);
	const [dataTongTienGiaoDich, setDataTongTienGiaoDich] = useState<GiaoDich.IThongKeGiaoDich[]>([]);
	const { setLoading, setFormSubmiting, formSubmiting } = objInit;

	const getSoDuViSinhVienModel = async (ssoId: string): Promise<number> => {
		setLoading(true);
		try {
			const res = await getSoDuViSinhVien(ssoId);
			setSoDuVi(res.data?.data ?? 0);
			return res.data?.data ?? 0;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	const chuyenVienThanhToanModel = async (payLoad: Partial<GiaoDich.TChuyenVienThanhToan>): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await chuyenVienThanhToan(payLoad);
			message.success('Lưu thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeGiaoDichdModel = async (payload?: { condition?: any; filters?: string[] }) => {
		setLoading(true);
		try {
			const res = await thongKeTheoHinhThucThanhToan(payload);
			setDataThongKe(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	const thongKeSoLuongGiaoDichModel = async (
		type: 'ngay' | 'thang' | 'nam',
		payload?: { condition?: { idDotThu?: string; startDate?: any; endDate?: any } },
	) => {
		// setLoading(true);
		try {
			const res = await thongKeSoLuongGiaoDich(type, payload);
			setDataTongTienGiaoDich(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		getSoDuViSinhVienModel,
		soDuVi,
		chuyenVienThanhToanModel,
		dataThongKe,
		thongKeGiaoDichdModel,
		thongKeSoLuongGiaoDichModel,
		dataTongTienGiaoDich,
	};
};
