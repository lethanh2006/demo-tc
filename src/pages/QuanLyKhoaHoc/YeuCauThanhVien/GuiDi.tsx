import { ETypeTableRequest } from '@/utils/constants';
import { Card } from 'antd';
import TableRequest from './components/TableRequest';

const PhongQLKH = () => {
  return (
    <Card title="Tổng hợp yêu cầu">
      <TableRequest type={ETypeTableRequest.GUI_DI} />
    </Card>
  );
};

export default PhongQLKH;
