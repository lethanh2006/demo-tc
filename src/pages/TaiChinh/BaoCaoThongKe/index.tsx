import { Card, Tabs } from 'antd';
import { useState } from 'react';
import { useIntl } from 'umi';
import BaoCaoThu from './BaoCaoThu';

const BaoCaoThongKePage = () => {
	const [activeTab, setActiveTab] = useState('Thu');
	const intl = useIntl();

	return (
		<Card title={intl.formatMessage({ id: 'baocaothongke.title' })} style={{ paddingTop: 18 }}>
			<Tabs onChange={(tab) => setActiveTab(tab)} activeKey={activeTab} type='card'>
				<Tabs.TabPane key='Thu' tab={intl.formatMessage({ id: 'baocaothongke.tab.thu' })} />
				<Tabs.TabPane key='Chi' tab={intl.formatMessage({ id: 'baocaothongke.tab.chi' })} />
				<Tabs.TabPane key='Quỹ' tab={intl.formatMessage({ id: 'baocaothongke.tab.quy' })} />
			</Tabs>

			{activeTab === 'Thu' ? <BaoCaoThu /> : null}
		</Card>
	);
};

export default BaoCaoThongKePage;
