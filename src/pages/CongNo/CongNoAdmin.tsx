import { Card } from 'antd';
import TableCongNo from './components/TableCongNo';
import { useEffect } from 'react';
import { useModel } from 'umi';

const CongNoAdmin = () => {
  const { getAllKyHocModel } = useModel('kyhoc');
  const { getAllNamHocModel } = useModel('namhoc');

  useEffect(() => {
    getAllKyHocModel();
    getAllNamHocModel();
  }, []);

  return (
    <Card bodyStyle={{ padding: 0 }} title="Công nợ">
      <TableCongNo />
    </Card>
  );
};

export default CongNoAdmin;
