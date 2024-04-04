import useInitModel from '@/hooks/useInitModel';
import { importToChucDuToan } from '@/services/KeHoachNam';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<KeHoachNam.IDuToanKinhPhi>('du-toan-kinh-phi', undefined, undefined, ipSlink);

	const { formSubmiting, setFormSubmiting, setDanhSach } = objInit;

	const importToChucDuToanModel = async (payload: any): Promise<KeHoachNam.IDuToanKinhPhi> => {
		if (formSubmiting) return Promise.reject('form submitting');
		setFormSubmiting(true);

		try {
			const response = await importToChucDuToan(payload);
			message.success('Import thành công!');

			setDanhSach(response?.data?.data);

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
	};
};
