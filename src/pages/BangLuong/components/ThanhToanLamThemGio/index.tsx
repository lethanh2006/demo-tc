import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { Card } from 'antd';

const ThanhToanLamThemGio = () => {
	return (
		<Card title={'Làm thêm giờ'}>
			<BangTongHop typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} notHasInit />
		</Card>
	);
};
export default ThanhToanLamThemGio;
