import useInitModel from '@/hooks/useInitModel';
import { thongKeKhoanThuChiTiet } from '@/services/TaiChinh/Thu/DotThu';
import { importKhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/khoanthu';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { getFilenameHeader } from '@/utils/utils';
import { message } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<KhoanThu.IRecord>('khoan-thu');

	const { setFormSubmiting, formSubmiting } = objInit;
	const [dataImport, setDataImport] = useState<KhoanThu.IDataImport>();

	const importKhoanThuModel = async (idNguonThu: string, file: any) => {
		if (formSubmiting) return;
		setFormSubmiting(true);
		try {
			const res = await importKhoanThu(idNguonThu, file);
			setDataImport(res.data?.data);
			message.success('Đã xử lý dữ liệu');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeKhoanThuChiTietModel = async (dto: {
		maKhoanThuList: string[];
		thoiGianBatDau: string;
		thoiGianKetThuc?: string;
	}): Promise<unknown> => {
		if (!dto.maKhoanThuList) return;
		if (formSubmiting) return Promise.reject('form submiting');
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
		dataImport,
		setDataImport,
		importKhoanThuModel,
		thongKeKhoanThuChiTietModel,
	};
};
