import useInitModel from '@/hooks/useInitModel';
import { exportBalance } from '@/services/TaiChinh/Thu/DoiSoat';
import fileDownload from 'js-file-download';

export default () => {
	const objInit = useInitModel<DoiSoatThanhToan.IBalance>('transaction/balance');
	const { setLoading } = objInit;

	const exportDoiSoatModel = async () => {
		setLoading(true);
		try {
			const res = await exportBalance();
			fileDownload(res.data, 'Đối soát số dư sinh viên.xlsx');
		} catch (error) {
			console.log(error);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		exportDoiSoatModel,
	};
};
