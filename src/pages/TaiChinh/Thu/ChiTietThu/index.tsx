import { Card, Tabs } from 'antd';
import { useState } from 'react';
import TableChiTietThu from './components/TableChiTietThu';

const ChiTietThuPage = () => {
  const [tabActive, setTabActive] = useState('1');

  return (
    <Card bodyStyle={{ paddingTop: 8 }}>
      <Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)} style={{ marginBottom: 6 }}>
        <Tabs.TabPane
          key="1"
          tab={<span style={{ fontSize: 16, fontWeight: 500 }}>Chi tiết thu</span>}
        />
        <Tabs.TabPane
          key="2"
          tab={<span style={{ fontSize: 16, fontWeight: 500 }}>Phân tách chi tiết</span>}
        />
      </Tabs>

      <TableChiTietThu phanTach={tabActive !== '1'} />
    </Card>
  );
};

export default ChiTietThuPage;
