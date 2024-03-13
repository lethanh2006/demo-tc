import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { useState } from 'react';
import { dataTangThem } from '@/pages/BangLuong/PhuCap/PhuCapTangThem/data';
import { initPhucap } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<PhuCapAnTrua.IRecord>('phu-cap-an-trua', undefined, undefined, ipTaiChinh);
	const [dataPhake, setDataPhake] = useState<any[]>(dataTangThem);
	const { getModel } = objInit;

	const handleInitData = async (thang: any, nam: any, getData?: () => void) => {
		try {
			const res = await initPhucap('phu-cap-an-trua',thang, nam);
			if (res) {
				message.success('Khởi tạo thành công');
				if (getData) getData();
				else getModel();
			}
		} catch (e) {
			console.log(e);
		}
	};

	return {
		dataPhake,
		setDataPhake,
		...objInit,
		handleInitData,
	};
};
