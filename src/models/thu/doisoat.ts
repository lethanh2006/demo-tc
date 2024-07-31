import useInitModel from '@/hooks/useInitModel';
import {
	exportBalance,
	hoanTienManySinhVien,
	hoanTienSinhVien,
	importSoDuSinhVien,
	kemTraSoSuSinhVien,
} from '@/services/TaiChinh/Thu/DoiSoat';
import { message } from 'antd';
import fileDownload from 'js-file-download';

export default () => {
	const objInit = useInitModel<DoiSoatThanhToan.IBalance>('transaction/balance');
	const { setLoading, formSubmiting, setFormSubmiting } = objInit;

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

	const hoanTienSinhVienModel = async (
		payLoad: {
			amount?: number;
			userSsoId: string;
			ghiChu?: string;
		},
		getData?: () => void,
	): Promise<any> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await hoanTienSinhVien(payLoad);
			if (getData) getData();
			message.success('Lưu thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const hoanTienManySinhVienModel = async (
		payLoad: { danhSachUserSsoId: any[]; ghiChu?: string },
		getData?: () => void,
	): Promise<any> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await hoanTienManySinhVien(payLoad);
			if (getData) getData();
			message.success('Lưu thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const importSoDuSinhVienModel = async (payload: { file: Blob }) => {
		if (formSubmiting) return;
		setFormSubmiting(true);

		try {
			const res = await importSoDuSinhVien(payload);
			message.success('Cập nhật thành công');

			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const kemTraSoSuSinhVienModel = async (payload: { file: Blob }) => {
		if (formSubmiting) return;
		setFormSubmiting(true);
		try {
			const res = await kemTraSoSuSinhVien(payload);
			fileDownload(res.data, 'Số dư sinh viên.xlsx');
		} catch (error) {
			console.log(error);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		exportDoiSoatModel,
		hoanTienSinhVienModel,
		hoanTienManySinhVienModel,
		importSoDuSinhVienModel,
		kemTraSoSuSinhVienModel,
	};
};
