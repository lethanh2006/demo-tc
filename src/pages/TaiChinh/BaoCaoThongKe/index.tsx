import { Card, Tabs } from 'antd';
import { useState } from 'react';
import BaoCaoThu from './BaoCaoThu';

const BaoCaoThongKePage = () => {
  const [activeTab, setActiveTab] = useState('Thu');

  return (
    <Card title="Báo cáo thống kê" bodyStyle={{ paddingTop: 18 }}>
      <Tabs onChange={(tab) => setActiveTab(tab)} activeKey={activeTab} type="card">
        <Tabs.TabPane key="Thu" tab="Thu" />
        <Tabs.TabPane key="Chi" tab="Chi" />
        <Tabs.TabPane key="Quỹ" tab="Quỹ" />
      </Tabs>

      {activeTab === 'Thu' ? <BaoCaoThu /> : null}
    </Card>
  );
};

export default BaoCaoThongKePage;
