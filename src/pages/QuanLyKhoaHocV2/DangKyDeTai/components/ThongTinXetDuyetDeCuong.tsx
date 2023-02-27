import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import {
  EPhaseDeTaiKHCN,
  EThaoTacDeTai,
  MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc,
} from '@/utils/constants';
import { Descriptions } from 'antd';
import { useModel } from 'umi';
import TableNhanXet from '../../HoiDongKHCN/components/CapNhatKetQuaHop/TableNhanXet';
import ThongTinDeCuong from './ThongTinDeCuong';
import TitleBieuMauHop from './TitleBieuMau';
const { Item } = Descriptions;

const ThongTinXetDuyetDeCuong = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const { typeXuLy } = useModel('detaikhcn');
  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <>
      <TitleBieuMauHop title="Đề cương khoa học công nghệ" />
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái xét duyệt đề cương</span>}>
          <b
            style={{
              color:
                MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc?.[
                  record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDeCuong ||
                    record?.trangThaiXetDuyetDeCuong
                ],
            }}
          >
            {record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDeCuong ||
              record?.trangThaiXetDuyetDeCuong ||
              'Chưa có hội đồng xét duyệt'}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp đề cương</span>}>
          <b style={{ color: record?.lockDeCuong ? '#28a745' : '#dc3545' }}>
            {record?.lockDeCuong ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={3} label={<span style={labelStyle}>Ghi chú xét duyệt</span>}>
          {record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.comment || record?.deCuongKhcn?.comment}
        </Item>
        <Item span={3} label={<span style={labelStyle}>Hội đồng</span>}>
          {record?.deCuongKhcn?.hoiDong?.ten}
        </Item>
      </Descriptions>
      {typeXuLy === EThaoTacDeTai.CAP_NHAT_KET_QUA_HOP && (
        <>
          <Descriptions>
            <Item
              span={3}
              label={<span style={{ fontWeight: 'bold' }}>Nhận xét của thành viên hội đồng</span>}
            >
              {' '}
            </Item>
          </Descriptions>
          <TableNhanXet phase={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG} />
        </>
      )}
      <ThongTinDeCuong record={record} />
    </>
  );
};

export default ThongTinXetDuyetDeCuong;
