import FilterSinhVien from '@/pages/DaoTao/SinhVien/FilterSinhVien';
import { useEffect } from 'react';
import { useModel } from 'umi';
import CardSinhVien from './CardSinhVien';

const HoaDonSinhVienPage = () => {
	const { setRecord: setKhoa } = useModel('daotao.khoasinhvien');
	const { setRecord: setNganh } = useModel('daotao.nganhdaotao');

	useEffect(() => {
		return () => {
			setKhoa(undefined);
			setNganh(undefined);
		};
	}, []);

	return <FilterSinhVien title='Công nợ sinh viên' child={CardSinhVien} />;
};

export default HoaDonSinhVienPage;
