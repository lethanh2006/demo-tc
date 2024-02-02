import useInitModel from '@/hooks/useInitModel';
import { kichHoatDotThu, tatKichHoatDotThu, thongKeDotThuChiTiet } from '@/services/TaiChinh/Thu/DotThu';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { message } from 'antd';
import fileDownload from 'js-file-download';

export default () => {
	const objInit = useInitModel<DotThu.IRecord>('dot-thu');
	const { setLoading, getAllModel } = objInit;

	const kichHoatDotThuModel = async (idDotThu: string, getData: any) => {
		if (!idDotThu) return;
		setLoading(true);
		await kichHoatDotThu(idDotThu);
		message.success('Kích hoạt thành công');
		getData();
	};

	const tatKichHoatDotThuModel = async (idDotThu: string, getData: any) => {
		if (!idDotThu) return;
		setLoading(true);
		await tatKichHoatDotThu(idDotThu);
		message.success('Đã hủy kích hoạt');
		getData();
	};

	const getDotThuKichHoatModel = async () => getAllModel(false, undefined, { kichHoat: true });

	const thongKeChiTietModel = async (idDotThu: string, tenDot: string): Promise<unknown> => {
		if (!idDotThu) return;
		setLoading(true);
		try {
			const res = await thongKeDotThuChiTiet(idDotThu);
			fileDownload(res.data, `Thống kê chi tiết đợt thu ${tenDot}.xlsx`);
			return res.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		kichHoatDotThuModel,
		tatKichHoatDotThuModel,
		getDotThuKichHoatModel,
		thongKeChiTietModel,
	};
};
