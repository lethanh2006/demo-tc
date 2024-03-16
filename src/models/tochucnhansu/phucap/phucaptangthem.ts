import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import {  initPhucapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import { message } from 'antd';

export default () => {
	const objInit = useInitModel<PhuCapAnTrua.IRecord>('phu-cap-tang-them', undefined, undefined, ipTaiChinh);

	const { getModel } = objInit;

	const handleInitData = async (thang: any, nam: any, getData?: () => void, mucChi?: any) => {
		try {
			const res = await initPhucapTangThem('phu-cap-tang-them', thang, nam, mucChi);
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
		...objInit,
		handleInitData,
	};
};
