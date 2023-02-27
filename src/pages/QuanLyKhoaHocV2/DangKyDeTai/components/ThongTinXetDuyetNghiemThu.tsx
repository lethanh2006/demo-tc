import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import {
  EPhaseDeTaiKHCN,
  EThaoTacDeTai,
  ETrangThaiNghiemThu,
  MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc,
} from '@/utils/constants';
import { Descriptions } from 'antd';
import { useModel } from 'umi';
import TableNhanXet from '../../HoiDongKHCN/components/CapNhatKetQuaHop/TableNhanXet';
import TableSanPhamDeCuong from '../../XetDuyetDeCuong/components/TableSanPhamDeCuong';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';
const { Item } = Descriptions;

const ThongTinXetDuyetNghiemThu = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const { typeXuLy } = useModel('detaikhcn');
  const labelStyle = {
    fontWeight: 'bold',
  };
  return (
    <>
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái xét duyệt nghiệm thu</span>}>
          <b
            style={{
              color:
                MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc?.[
                  record?.xetDuyetKhcnTemp?.trangThaiNghiemThu ||
                    record?.trangThaiNghiemThu ||
                    ETrangThaiNghiemThu.CHUA_DUYET
                ],
            }}
          >
            {record?.xetDuyetKhcnTemp?.trangThaiNghiemThu ||
              record?.trangThaiNghiemThu ||
              ETrangThaiNghiemThu.CHUA_DUYET}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp nghiệm thu</span>}>
          <b style={{ color: record?.lockNghiemThu ? '#28a745' : '#dc3545' }}>
            {record?.lockNghiemThu ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={3} label={<span style={labelStyle}>Ghi chú xét duyệt</span>}>
          {record?.xetDuyetKhcnTemp?.ketQuaNghiemThu?.comment || record?.nghiemThuKhcn?.comment}
        </Item>
        <Item span={3} label={<span style={labelStyle}>Hội đồng</span>}>
          {record?.nghiemThuKhcn?.hoiDong?.ten}
        </Item>
      </Descriptions>
      <Descriptions>
        <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Kết quả sản phẩm</span>}>
          {''}
        </Item>
      </Descriptions>
      <TableSanPhamDeCuong phase="ThucHien" mode="view" />
      <br />
      <Descriptions>
        <Item
          span={2}
          label={<span style={{ fontWeight: 'bold' }}>Tiến độ thực hiện theo từng giai đoạn</span>}
        >
          {''}
        </Item>
      </Descriptions>
      <TableTimelineDeCuong phase="ThucHien" type="TimelineDeCuong" mode="view" />
      <br />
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
          <TableNhanXet phase={EPhaseDeTaiKHCN.NGHIEM_THU} />
        </>
      )}
    </>
  );
};

export default ThongTinXetDuyetNghiemThu;
