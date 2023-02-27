import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Descriptions } from 'antd';
import TableKetQuaSauNghiemThu from '../../SauNghiemThu/components/TableKetQuaSauNghiemThu';
const { Item } = Descriptions;

const ThongTinSauNghiemThu = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const labelStyle = {
    fontWeight: 'bold',
  };
  return (
    <>
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái</span>}>
          <b
            style={{
              color: record.hoanThanh ? '#28a745' : '#007bff',
            }}
          >
            {record?.hoanThanh ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp</span>}>
          <b style={{ color: record?.lockSauNghiemThu ? '#28a745' : '#dc3545' }}>
            {record?.lockSauNghiemThu ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
      </Descriptions>
      <Descriptions>
        <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Kết quả sau nghiệm thu</span>}>
          {''}
        </Item>
      </Descriptions>
      <TableKetQuaSauNghiemThu mode="view" />
    </>
  );
};

export default ThongTinSauNghiemThu;
