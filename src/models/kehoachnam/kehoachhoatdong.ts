import useInitModel from '@/hooks/useInitModel';
import { postKeHoachHoatDong } from '@/services/KeHoachNam';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<KeHoachNam.IKeHoachHoatDong>('ke-hoach-hoat-dong-nam', undefined, undefined, ipSlink);

	const { formSubmiting, setFormSubmiting } = objInit;

	const postKeHoachHoatDongModel = async (
		payLoad: KeHoachNam.TpostKeHoachHoatDong,
		getData?: any,
	): Promise<KeHoachNam.TpostKeHoachHoatDong> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await postKeHoachHoatDong(payLoad);
			message.success('Thêm mới thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		postKeHoachHoatDongModel,
	};
};
