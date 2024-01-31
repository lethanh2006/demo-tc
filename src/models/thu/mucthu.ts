import useInitModel from '@/hooks/useInitModel';
import { dongBoMucThu, importMucThu, kichHoatMucThu, tatKichHoatMucThu } from '@/services/TaiChinh/Thu/MucThu/mucthu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<MucThu.IRecord>('muc-thu');
	const { setLoading, setFormSubmiting, formSubmiting } = objInit;
	const [dataImport, setDataImport] = useState<MucThu.IDataImport>();

	const kichHoatMucThuModel = async (idMucThu: string, getData: any) => {
		if (!idMucThu) return;
		setLoading(true);
		await kichHoatMucThu(idMucThu);
		message.success('Kích hoạt thành công');
		getData();
	};

	const tatKichHoatMucThuModel = async (idMucThu: string, getData: any) => {
		if (!idMucThu) return;
		setLoading(true);
		await tatKichHoatMucThu(idMucThu);
		message.success('Đã hủy kích hoạt');
		getData();
	};

	const importMucThuModel = async (file: any) => {
		if (formSubmiting) return;
		setFormSubmiting(true);
		try {
			const res = await importMucThu(file);
			setDataImport(res.data?.data);
			message.success('Đã xử lý dữ liệu');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const dongBoMucThuModel = async (namHocId: string, payLoad: Partial<MucThu.IRecord[]>): Promise<MucThu.IRecord> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await dongBoMucThu(namHocId, payLoad);
			message.success('Lưu thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		dongBoMucThuModel,
		kichHoatMucThuModel,
		tatKichHoatMucThuModel,
		importMucThuModel,
		dataImport,
		...objInit,
	};
};
