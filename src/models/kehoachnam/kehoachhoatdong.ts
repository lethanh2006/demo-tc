import useInitModel from '@/hooks/useInitModel';
import {
	duyetKeHoachHoatDong,
	ghiChuTaiChinh,
	postKeHoachHoatDong,
	getThongKeTaiChinhKHHĐ,
	putKeHoachNamHoatDong,
} from '@/services/KeHoachNam';
import type { ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<Partial<KeHoachNam.IKeHoachHoatDong>>(
		'ke-hoach-hoat-dong-nam',
		undefined,
		undefined,
		ipSlink,
	);
	const [thongKeTaiChinhKHHĐ, setTTaiChinhKHHĐ] = useState<any>();
	const { formSubmiting, setFormSubmiting, setLoading } = objInit;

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

	const duyetKeHoachHoatDongModel = async (
		keHoachHoatDongId: string,
		payLoad: {
			phongTaiChinhDuyet: ETrangThaiKeHoachHoatDong;
			noiDungGopY?: string;
		},
		getData?: () => void,
	): Promise<KeHoachNam.IKeHoachHoatDong> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await duyetKeHoachHoatDong(keHoachHoatDongId, payLoad);
			message.success('Lưu thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const ghiChuTaiChinhModel = async (
		keHoachHoatDongId: string,
		payLoad: {
			noiDung: string;
		},
		getData?: () => void,
	): Promise<KeHoachNam.IKeHoachHoatDong> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await ghiChuTaiChinh(keHoachHoatDongId, payLoad);
			message.success('Lưu thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const putKeHoachNamHoatDongModel = async (
		idKeHoachHoatDong: string,
		payLoad: any,
		getData?: any,
	): Promise<string[]> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await putKeHoachNamHoatDong(idKeHoachHoatDong, payLoad);
			message.success('Lưu thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeTaiChinhKHHĐModel = async (payload?: { condition?: any; filters?: any[] }): Promise<any> => {
		setLoading(true);

		try {
			const res = await getThongKeTaiChinhKHHĐ(payload);
			setTTaiChinhKHHĐ(res.data?.data);
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		postKeHoachHoatDongModel,
		duyetKeHoachHoatDongModel,
		ghiChuTaiChinhModel,
		putKeHoachNamHoatDongModel,
		thongKeTaiChinhKHHĐModel,
		thongKeTaiChinhKHHĐ,
	};
};
