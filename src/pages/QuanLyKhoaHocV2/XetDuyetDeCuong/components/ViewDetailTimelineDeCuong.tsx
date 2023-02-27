import TagUrl from '@/components/TagUrl';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { currencyFormat } from '@/utils/utils';
import { Descriptions } from 'antd';
import moment from 'moment';
const { Item } = Descriptions;

const ViewDeTailTimelineDeCuong = (props: { record: DeTaiKHCN.TimeLine }) => {
  const { record } = props;
  return (
    <Descriptions column={{ xs: 2, sm: 2, md: 4, lg: 6, xl: 6, xxl: 6 }}>
      <Item label={<b>Nội dung</b>} span={6}>
        {record?.noiDungTimeline}
      </Item>
      <Item label={<b>Kết quả cần đạt</b>} span={6}>
        {record.ketQuaDuKien}
      </Item>

      <Item label={<b>Thời gian thực hiện</b>} span={3}>
        {moment(record.startDate).format('DD/MM/YYYY')} -{' '}
        {moment(record.endDate).format('DD/MM/YYYY')}
      </Item>
      <Item label={<b>Kinh phí dự kiến</b>} span={3}>
        {currencyFormat(record?.kinhPhiDuKien)} VNĐ
      </Item>
      <Item label={<b>Minh chứng</b>} span={3}>
        <TagUrl data={record.sanPhamUrl} />
      </Item>
    </Descriptions>
  );
};

export default ViewDeTailTimelineDeCuong;
