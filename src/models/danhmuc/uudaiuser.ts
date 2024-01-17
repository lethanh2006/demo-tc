import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { getUuDaiAvailable } from '@/services/TaiChinh/Thu/HoaDon';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IUuDaiUser>('uu-dai-thanh-toan/user');
	const { setLoading, setDanhSach } = objInit;

	const getUuDaiByHoaDonModel = async (hoaDonId: string): Promise<UuDaiThanhToan.IUuDaiUser[]> => {
		setLoading(true);
		try {
			const res = await getUuDaiAvailable(hoaDonId);
			setDanhSach(res.data?.data ?? []);
			return res.data?.data;
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		getUuDaiByHoaDonModel,
	};
};
