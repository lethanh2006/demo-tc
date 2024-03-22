import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { handleExportMau09, initPhucapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import { message, Modal } from 'antd';
import FormWaiting from '@/components/Loading/FormWaiting';
import { PhuCapTangThem } from '@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapTangThem/typings';
import fileDownload from 'js-file-download';

export default () => {
	const objInit = useInitModel<PhuCapTangThem.IRecord>('phu-cap-tang-them', undefined, undefined, ipTaiChinh);

	const { getModel } = objInit;

	const handleInitData = async (thang: any, nam: any, getData?: () => void, mucChi?: any) => {
		try {
			FormWaiting('Đang khởi tạo');
			const res = await initPhucapTangThem('phu-cap-tang-them', thang, nam, mucChi);
			if (res) {
				message.success('Khởi tạo thành công');
				if (getData) getData();
				else getModel();
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportMau09Model = async (thang?: any, nam?: any) => {
		try {
			FormWaiting('Hệ thống đang xuất mẫu');
			const res = await handleExportMau09('phu-cap-tang-them', thang, nam);
			if (res) {
				fileDownload(res?.data, `Mẫu 09_phu-cap-tang-them.xlsx`);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	return {
		...objInit,
		handleInitData,
		handleExportMau09Model,
	};
};
