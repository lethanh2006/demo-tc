import FilterSinhVien from '@/pages/DaoTao/SinhVien/FilterSinhVien';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import CardSinhVien from './CardSinhVien';

const HoaDonSinhVienPage = () => {
	const intl = useIntl();
	const { setRecord: setKhoa } = useModel('daotao.khoasinhvien');
	const { setRecord: setNganh } = useModel('daotao.nganhdaotao');

	useEffect(() => {
		return () => {
			setKhoa(undefined);
			setNganh(undefined);
		};
	}, []);

	return <FilterSinhVien title={intl.formatMessage({ id: 'thongtinthu.congno.title' })} child={CardSinhVien} />;
};

export default HoaDonSinhVienPage;
