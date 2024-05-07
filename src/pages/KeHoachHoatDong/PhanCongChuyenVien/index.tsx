import NotAccessible from '@/pages/exception/403';
import { useEffect } from 'react';
import { useModel } from 'umi';
import KeHoachNamPage from '../KeHoachNam';

const PhanCongChuyenVienPage = () => {
	const { getChucVuNhanSuModel, dataChucVuNhanSu } = useModel('tochucnhansu.nhansu');
	const isTruongPhoPhong = dataChucVuNhanSu?.isBanGiamDoc || dataChucVuNhanSu?.isTruongPhongPhoPhong;

	useEffect(() => {
		getChucVuNhanSuModel();
	}, []);

	return isTruongPhoPhong ? <KeHoachNamPage /> : <NotAccessible />;
};

export default PhanCongChuyenVienPage;
