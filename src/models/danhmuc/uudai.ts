import useInitModel from '@/hooks/useInitModel';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<UuDaiThanhToan.IRecord>('uu-dai-thanh-toan');
	const { setLoading, getAllService } = objInit;
	const [danhSachUuDaiHoaDon, setDanhSachUuDaiHoaDon] = useState<UuDaiThanhToan.IUuDaiUserBill[]>([]);

	const getUuDaiHoaDonModel = async (billIdentityCode?: string): Promise<UuDaiThanhToan.IUuDaiUserBill[]> => {
		setLoading(true);
		try {
			if (billIdentityCode) {
				const res = await getAllService(undefined, `user-bill/bill/${billIdentityCode}/many`);
				setDanhSachUuDaiHoaDon(res.data?.data ?? []);

				return res.data?.data;
			} else {
				setDanhSachUuDaiHoaDon([]);
				return [];
			}
		} catch (error) {
			return Promise.reject(error);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		danhSachUuDaiHoaDon,
		setDanhSachUuDaiHoaDon,
		getUuDaiHoaDonModel,
	};
};
