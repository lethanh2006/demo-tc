import useInitModel from '@/hooks/useInitModel';
import { duyetKeHoachNam, thongKeKeHoachNamTungNam } from '@/services/KeHoachNam';
import type { ETrangThaiPhongTaiChinhKHN } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<KeHoachNam.IRecord>('ke-hoach-nam', undefined, undefined, ipSlink);
	const { formSubmiting, setFormSubmiting, setLoading } = objInit;
	const [thongKeKeHoachTungNam, setThongKeKeHoachTungNam] = useState<KeHoachNam.IThongKeKeHoachNamTungNam>();

	const duyetKeHoachNamModel = async (
		idKeHoach: string,
		payLoad: {
			trangThaiDuyetPhongTaiChinh?: ETrangThaiPhongTaiChinhKHN;
			ghiChu?: string;
			maNguonKinhPhi?: string[];
		},
		getData?: () => void,
	): Promise<any> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await duyetKeHoachNam(idKeHoach, payLoad);
			message.success('Lưu thành công');

			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeKeHoachTungNamModel = async (nam: number): Promise<KeHoachNam.IThongKeKeHoachNamTungNam[]> => {
		setLoading(true);

		try {
			const res = await thongKeKeHoachNamTungNam(nam);
			setThongKeKeHoachTungNam(res.data?.data);
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		thongKeKeHoachTungNam,
		duyetKeHoachNamModel,
		thongKeKeHoachTungNamModel,
	};
};
