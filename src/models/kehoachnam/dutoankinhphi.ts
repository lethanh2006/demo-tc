import useInitModel from '@/hooks/useInitModel';
import { importToChucDuToan, postManyDuToan, putGhiChuDuToanKinhPhi } from '@/services/KeHoachNam';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<KeHoachNam.IDuToanKinhPhi>('du-toan-kinh-phi', undefined, undefined, ipSlink);

	const { formSubmiting, setFormSubmiting } = objInit;

	const importToChucDuToanModel = async (payload: any): Promise<KeHoachNam.IDuToanKinhPhi> => {
		if (formSubmiting) return Promise.reject('form submitting');
		setFormSubmiting(true);

		try {
			const response = await importToChucDuToan(payload);
			message.success('Import thành công!');
			return response?.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	const postManyDuToanModel = async (
		keHoachHoatDongId: string,
		payload: { danhSachDuToanKinhPhi: KeHoachNam.IDuToanKinhPhi[] },
		getData?: () => void,
	): Promise<KeHoachNam.IDuToanKinhPhi> => {
		if (formSubmiting) return Promise.reject('form submitting');
		setFormSubmiting(true);

		try {
			const response = await postManyDuToan(keHoachHoatDongId, payload);
			if (getData) getData();
			return response?.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	const putGhiChuDuToanKinhPhiModel = async (
		idDuToanKinhPhi: string,
		payload: { noiDung: string },
		getData?: () => void,
	): Promise<KeHoachNam.IDuToanKinhPhi> => {
		if (formSubmiting) return Promise.reject('form submitting');
		setFormSubmiting(true);

		try {
			const response = await putGhiChuDuToanKinhPhi(idDuToanKinhPhi, payload);
			message.success('Lưu thành công');
			if (getData) getData();
			return response?.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		importToChucDuToanModel,
		postManyDuToanModel,
		putGhiChuDuToanKinhPhiModel,
	};
};
