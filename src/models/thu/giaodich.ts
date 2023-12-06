import useInitModel from '@/hooks/useInitModel';
import { chuyenVienThanhToan, getSoDuViSinhVien } from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<GiaoDich.IRecord>('transaction');
	const [soDuVi, setSoDuVi] = useState<number>(0);
	const { setLoading, setFormSubmiting, formSubmiting } = objInit;

	const getSoDuViSinhVienModel = async (ssoId: any) => {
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

	const chuyenVienThanhToanModel = async (
		payLoad: Partial<GiaoDich.TChuyenVienThanhToan>,
	): Promise<GiaoDich.TChuyenVienThanhToan> => {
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
	return {
		...objInit,
		getSoDuViSinhVienModel,
		soDuVi,
		chuyenVienThanhToanModel,
	};
};
