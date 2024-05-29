import useInitModel from '@/hooks/useInitModel';
import { getChucVuNhanSu, getThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu';
import type { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import { ipNhanSu } from '@/utils/ip';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<ThongTinNhanSu.IRecord>('thong-tin-nhan-su', undefined, undefined, ipNhanSu);
	const [dataUser, setDataUser] = useState<ThongTinNhanSu.IRecord>();
	const [dataChucVuNhanSu, setDataChucVuNhanSu] = useState<ThongTinNhanSu.IChucVuNhanSu>();

	const getThongTinCaNhan = async () => {
		try {
			const res = await getThongTinNhanSu();
			if (res) {
				setDataUser(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const getChucVuNhanSuModel = async (): Promise<ThongTinNhanSu.IChucVuNhanSu> => {
		try {
			const res = await getChucVuNhanSu();
			setDataChucVuNhanSu(res.data?.data);
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
		}
	};

	return {
		...objInit,
		dataUser,
		getThongTinCaNhan,
		getChucVuNhanSuModel,
		dataChucVuNhanSu,
	};
};
