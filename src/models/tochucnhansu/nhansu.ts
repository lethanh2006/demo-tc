import useInitModel from '@/hooks/useInitModel';
import { getThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu';
import type { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import { ipNhanSu } from '@/utils/ip';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<ThongTinNhanSu.IRecord>('thong-tin-nhan-su', undefined, undefined, ipNhanSu);
	const [dataUser, setDataUser] = useState<ThongTinNhanSu.IRecord>();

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

	return {
		...objInit,
		dataUser,
		getThongTinCaNhan,
	};
};
