import CellFileNameTable from '@/pages/account/center/components/CellFileNameTable';
import type { DotDangKy } from '@/services/QuanLyKhoaHocV2/DotDangKy/typings';
import { Descriptions } from 'antd';
import moment from 'moment';

const { Item } = Descriptions;
const ViewDetail = (props: { record?: DotDangKy.Record }) => {
  const { record } = props;

  const renderDateTime = (date?: string) => moment(date).format('DD/MM/YYYY');

  return (
    <Descriptions size="small" bordered column={{ xs: 2, sm: 2, md: 4, lg: 4, xl: 4, xxl: 4 }}>
      <Item label={<b>Tên đợt</b>} span={4}>
        {record?.ten}
      </Item>
      <Item label={<b>Thời gian bắt đầu</b>} span={2}>
        {renderDateTime(record?.ngayBatDau)}
      </Item>
      <Item label={<b>Thời gian kết thúc</b>} span={2}>
        {renderDateTime(record?.ngayKetThuc)}
      </Item>
      <Item label={<b>Thời gian bắt đầu đăng ký</b>} span={2}>
        {renderDateTime(record?.ngayBatDauDangKy)}
      </Item>
      <Item label={<b>Thời gian kết thúc đăng ký</b>} span={2}>
        {renderDateTime(record?.ngayKetThucDangKy)}
      </Item>
      <Item label={<b>Thời gian bắt đầu xét duyệt</b>} span={2}>
        {renderDateTime(record?.ngayBatDauXetDuyet)}
      </Item>
      <Item label={<b>Thời gian kết thúc xét duyệt</b>} span={2}>
        {renderDateTime(record?.ngayKetThucXetDuyet)}
      </Item>
      <Item label={<b>Thời gian bắt đầu nộp đề cương</b>} span={2}>
        {renderDateTime(record?.ngayBatDauDeCuong)}
      </Item>
      <Item label={<b>Thời gian kết thúc nộp đề cương</b>} span={2}>
        {renderDateTime(record?.ngayKetThucDeCuong)}
      </Item>
      <Item label={<b>Thời gian bắt đầu nghiệm thu</b>} span={2}>
        {renderDateTime(record?.ngayBatDauNghiemThu)}
      </Item>
      <Item label={<b>Thời gian kết thúc nghiệm thu</b>} span={2}>
        {renderDateTime(record?.ngayKetThucNghiemThu)}
      </Item>
      <Item label={<b>Văn bản kèm theo</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
      <Item label={<b>Mẫu đề tài A</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
      <Item label={<b>Mẫu đề tài B</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
      <Item label={<b>Mẫu đề tài C</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
      <Item label={<b>Mẫu đề tài D</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
      <Item label={<b>Mẫu nhận xét hội đồng</b>} span={2}>
        <CellFileNameTable data={record?.vanBanKemTheoUrl ?? []} />
      </Item>
    </Descriptions>
  );
};

export default ViewDetail;
