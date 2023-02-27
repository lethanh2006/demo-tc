import TagUrl from '@/components/TagUrl';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc } from '@/utils/constants';
import { Descriptions } from 'antd';
import ThongTinDeCuong from './ThongTinDeCuong';
import TitleBieuMauHop from './TitleBieuMau';
const { Item } = Descriptions;

const ThongTinNopDeCuong = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <>
      <TitleBieuMauHop title="Đề cương khoa học công nghệ" />
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái tiếp nhận đề cương</span>}>
          <b
            style={{
              color: MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc?.[record?.trangThaiNopDeCuong],
            }}
          >
            {record?.trangThaiNopDeCuong}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp đề cương</span>}>
          <b style={{ color: record?.lockNopDeCuong ? '#28a745' : '#dc3545' }}>
            {record?.lockNopDeCuong ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={3} label={<span style={labelStyle}>Ghi chú tiếp nhận</span>}>
          {record?.commentNopDeCuong}
        </Item>
        <Item span={2} label={<span style={labelStyle}>Scan đề cương</span>}>
          <TagUrl data={[record?.deCuongKhcn?.scanDeCuong]} />
        </Item>
        <Item span={1} label={<span style={labelStyle}>Hợp đồng</span>}>
          <TagUrl data={[record?.deCuongKhcn?.hopDong]} />
        </Item>
      </Descriptions>
      <ThongTinDeCuong record={record} />
    </>
  );
};

export default ThongTinNopDeCuong;
