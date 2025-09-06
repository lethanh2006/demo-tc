import useInitModel from '@/hooks/useInitModel';
import {
	ketThucDotThu,
	kichHoatDotThu,
	thongKeDotThuChiTiet,
	thongKeDotThuChiTietLoaiKhoanThu,
} from '@/services/TaiChinh/Thu/DotThu';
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
		} finally {
			setFormSubmiting(false);
		}
	};

	const getDotThuKichHoatModel = async () => getAllModel(false, undefined, { kichHoat: true });

	const thongKeDotThuChiTietModel = async (dto: {
		dotThuIds: string[];
		thoiGianKetThuc?: string;
	}): Promise<unknown> => {
		if (!dto.dotThuIds) return;
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await thongKeDotThuChiTiet(dto);
			fileDownload(res.data, getFilenameHeader(res));
			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeDotThuChiTietLoaiKhoanThuModel = async (dto: { dotThuId: string }): Promise<unknown> => {
		if (!dto.dotThuId) return;
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await thongKeDotThuChiTietLoaiKhoanThu(dto);
			fileDownload(res.data, getFilenameHeader(res));
			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setFormSubmiting(false);
		}
	};

	const ketThucDotThuModel = async (idDotThu: string, getData?: () => void): Promise<DotThu.IRecord> => {
		if (!idDotThu) return Promise.reject('Invalid DotThu');
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await ketThucDotThu(idDotThu);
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
		kichHoatDotThuModel,
		getDotThuKichHoatModel,
		thongKeDotThuChiTietModel,
		ketThucDotThuModel,
		thongKeDotThuChiTietLoaiKhoanThuModel,
	};
};
