import { NotificationType } from '@/services/ThongBao/constant';
import { Card } from 'antd';
import { useIntl } from 'umi';
import TabViewThongBao from './TabViewThongBao';

const ThongBaoEmailPage = () => {
    const intl = useIntl();
	return (
		<Card title={intl.formatMessage({ id: 'thongbao.email' })}>
			<TabViewThongBao notiType={NotificationType.EMAIL} />
		</Card>
	);
};

export default ThongBaoEmailPage;
