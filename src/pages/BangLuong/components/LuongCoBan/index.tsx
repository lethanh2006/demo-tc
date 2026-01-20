import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { Card } from 'antd';

import { useIntl } from 'umi';

const LuongCoBan = () => {
	const intl = useIntl();
	return (
		<Card title={intl.formatMessage({ id: 'thongtinchi.bangluong.luongcoso.title' })}>
			<BangTongHop typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} notHasInit={true} />
		</Card>
	);
};
export default LuongCoBan;
