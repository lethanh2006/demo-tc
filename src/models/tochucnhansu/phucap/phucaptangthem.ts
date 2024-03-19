import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import {  initPhucapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import {message, Modal} from 'antd';
import FormWaiting from "@/components/Loading/FormWaiting";
import {PhuCapTangThem} from "@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapTangThem/typings";

export default () => {
	const objInit = useInitModel<PhuCapTangThem.IRecord>('phu-cap-tang-them', undefined, undefined, ipTaiChinh);

	const { getModel } = objInit;

	const handleInitData = async (thang: any, nam: any, getData?: () => void, mucChi?: any) => {
		try {
      FormWaiting('Đang khởi tạo')
			const res = await initPhucapTangThem('phu-cap-tang-them', thang, nam, mucChi);
			if (res) {
				message.success('Khởi tạo thành công');
				if (getData) getData();
				else getModel();
			}
		} catch (e) {
			console.log(e);
		}finally {
      Modal.destroyAll();
    }
	};

	return {
		...objInit,
		handleInitData,
	};
};
