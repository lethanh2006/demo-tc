import useInitModel from '@/hooks/useInitModel';
import { importKhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/khoanthu';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { message } from 'antd';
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

	return {
		...objInit,
		dataImport,
		setDataImport,
		importKhoanThuModel,
	};
};
