import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { Descriptions } from 'antd';
import TableDienGiaiGioNghienCuu from './TableDienGiaiGioNghienCuu';
const { Item } = Descriptions;

const ViewThongTinXetDuyet = (props: { record: KhaiBaoNCKH.Record }) => {
  const { record } = props;
  return (
    <div>
      <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
        <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Kết quả duyệt</span>}>
          <b style={{ color: 'red' }}>{record?.ketQuaDuyet}</b>
        </Item>
        <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Ghi chú xử lý</span>}>
          {record?.ghiChuDuyet ?? 'Không có ghi chú'}
        </Item>
        <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số giờ NCKH</span>}>
          <b>{record?.soGioNCKH ?? 0} giờ</b>
        </Item>

        <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Ghi chú số giờ</span>}>
          {record?.ghiChuSoGio ?? 'Không có ghi chú'}
        </Item>
      </Descriptions>
      <Descriptions>
        <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Diễn giải chi tiết</span>}>
          {' '}
        </Item>
      </Descriptions>
      <TableDienGiaiGioNghienCuu mode="view" />
    </div>
  );
};

export default ViewThongTinXetDuyet;
