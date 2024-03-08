import useInitModel from '@/hooks/useInitModel';
import { duyetKeHoachNam } from '@/services/KeHoachNam';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<KeHoachNam.IRecord>('ke-hoach-nam', undefined, undefined, ipSlink);
	const { formSubmiting, setFormSubmiting } = objInit;

	const duyetKeHoachNamModel = async (payLoad: string[], getData?: any): Promise<string[]> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await duyetKeHoachNam(payLoad);
			message.success('Lưu thành công');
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
		duyetKeHoachNamModel,
	};
};
