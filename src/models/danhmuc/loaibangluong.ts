import useInitModel from '@/hooks/useInitModel';
import { DMBangLuong } from '@/services/DanhMuc/LoaiBangLuong/typing';
import { ipTaiChinh } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<DMBangLuong.IRecord>('danh-muc-luong-phu-cap', undefined, undefined, ipTaiChinh);
	const { putModel, getModel } = objInit;

	const handleChangeStatus = async (id: string, trangThai: boolean, getData?: () => void) => {
		try {
			putModel(id, { active: trangThai }, () => {
				if (getData) getData();
				else getModel();
			});
		} catch (e) {
			console.log(e);
		}
	};

	return {
		...objInit,
		handleChangeStatus,
	};
};
