import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { Card } from 'antd';

import { useIntl } from 'umi';

const ThanhToanLamThemGio = () => {
	const intl = useIntl();
	return (
		<Card title={intl.formatMessage({ id: 'thongtinchi.bangluong.lamthemgio.title' })}>
			<BangTongHop typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} notHasInit />
		</Card>
	);
};
export default ThanhToanLamThemGio;
