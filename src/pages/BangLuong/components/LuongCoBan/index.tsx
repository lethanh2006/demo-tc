import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { Card } from 'antd';

const LuongCoBan = () => {
	return (
		<Card title={'Lương cơ bản'}>
			<BangTongHop typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} notHasInit={true} />
		</Card>
	);
};
export default LuongCoBan;
