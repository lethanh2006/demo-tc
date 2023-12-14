import useInitModel from '@/hooks/useInitModel';
import { khoiTaoMucThuHocPhi, putManyMucThuHocPhi } from '@/services/TaiChinh/Thu/MucThuHocPhi';
import type { MucThuHocPhi } from '@/services/TaiChinh/Thu/MucThuHocPhi/typing';
import { ipDaoTao } from '@/utils/ip';
import { chuanHoaObject } from '@/utils/utils';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<MucThuHocPhi.IRecord>('muc-thu-hoc-phi', undefined, undefined, ipDaoTao);
	const { formSubmiting, setFormSubmiting, setVisibleForm } = objInit;

	const khoiTaoMucThuHocPhiModel = async (maNamHoc: string): Promise<MucThuHocPhi.IRecord> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await khoiTaoMucThuHocPhi(maNamHoc);
			message.success('Đã khởi tạo thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const putManyModel = async (payload: Partial<MucThuHocPhi.IRecord>, getData?: () => void): Promise<unknown> => {
		if (formSubmiting) Promise.reject('Form submiting');
		setFormSubmiting(true);
		try {
			const res = await putManyMucThuHocPhi(payload.maNamHoc ?? '', chuanHoaObject(payload));
			message.success('Thêm mới thành công');
			if (getData) getData();
			setVisibleForm(false);

			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		khoiTaoMucThuHocPhiModel,
		putManyModel,
	};
};
