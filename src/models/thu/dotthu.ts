import useInitModel from '@/hooks/useInitModel';
import { kichHoatDotThu, thongKeDotThuChiTiet, thongKeKhoanThuChiTiet } from '@/services/TaiChinh/Thu/DotThu';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { getFilenameHeader } from '@/utils/utils';
import { message } from 'antd';
import fileDownload from 'js-file-download';

export default () => {
	const objInit = useInitModel<DotThu.IRecord>('dot-thu');
	const { getAllModel, formSubmiting, setFormSubmiting } = objInit;

	const kichHoatDotThuModel = async (
		idDotThu: string,
		type: 'active' | 'inactive',
		getData?: () => void,
	): Promise<DotThu.IRecord> => {
		if (!idDotThu) return Promise.reject('Invalid DotThu');
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await kichHoatDotThu(idDotThu, type);
			message.success('Lưu thành công');
			if (getData) getData();

			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		}
	};

	const getDotThuKichHoatModel = async () => getAllModel(false, undefined, { kichHoat: true });

	const thongKeDotThuChiTietModel = async (dto: { dotThuIds: string[], thoiGianKetThuc?: Date }): Promise<unknown> => {
		const { dotThuIds } = dto;
		if (!dotThuIds) return;
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await thongKeDotThuChiTiet({ dotThuIds });
			fileDownload(res.data, getFilenameHeader(res));
			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeKhoanThuChiTietModel = async (dto: {
		maKhoanThuList: string[];
		thoiGianBatDau: Date,
		thoiGianKetThuc?: Date
	}): Promise<unknown> => {
		const { maKhoanThuList } = dto;
		if (!maKhoanThuList) {
			return;
		}
		if (formSubmiting) {
			return Promise.reject('form submiting');
		}
		setFormSubmiting(true);

		try {
			const res = await thongKeKhoanThuChiTiet(dto);
			fileDownload(res.data, getFilenameHeader(res));
			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		kichHoatDotThuModel,
		getDotThuKichHoatModel,
		thongKeKhoanThuChiTietModel,
		thongKeDotThuChiTietModel,
	};
};
