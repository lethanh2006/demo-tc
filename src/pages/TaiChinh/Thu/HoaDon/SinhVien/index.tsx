import FilterSinhVien from '@/pages/DaoTao/SinhVien/FilterSinhVien';
import CardSinhVien from './CardSinhVien';

const HoaDonSinhVienPage = () => {
	return <FilterSinhVien title='Công nợ sinh viên' child={CardSinhVien} />;
};

export default HoaDonSinhVienPage;
