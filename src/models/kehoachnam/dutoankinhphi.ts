import useInitModel from '@/hooks/useInitModel';
import {
	dieuPhoiLanhLaoDuyet,
	importToChucDuToan,
	postManyDuToan,
	putGhiChuDuToanKinhPhi,
	thongKeTrangThaiKinhPhi,
} from '@/services/KeHoachNam';
import type { ETrangThaiDieuPhoiPhongTaiChinh } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<KeHoachNam.IDuToanKinhPhi>('du-toan-kinh-phi', undefined, undefined, ipSlink);
	const { formSubmiting, setFormSubmiting, setLoading } = objInit;
	const [thongKeKHHD, setThongKeKHHD] = useState<KeHoachNam.IThongKeKeHoachHoatDong>();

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

	const thongKeTrangThaiKinhPhiModel = async (idDot: string): Promise<any[]> => {
		setLoading(true);

		try {
			const res = await thongKeTrangThaiKinhPhi(idDot);
			setThongKeKHHD(res.data?.data);
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	const dieuPhoiLanhLaoDuyetModel = async (
		idKHHĐ: string,
		payLoad: {
			thongTinChuyenVienDuyet: KeHoachNam.TThongTinChuyenVienDuyet;
			trangThaiDieuPhoiPhongTaiChinh: ETrangThaiDieuPhoiPhongTaiChinh;
		},
		getData?: any,
	): Promise<string[]> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await dieuPhoiLanhLaoDuyet(idKHHĐ, payLoad);
			message.success('Gửi duyệt thành công');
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
		thongKeKHHD,
		importToChucDuToanModel,
		postManyDuToanModel,
		putGhiChuDuToanKinhPhiModel,
		thongKeTrangThaiKinhPhiModel,
		dieuPhoiLanhLaoDuyetModel,
	};
};
