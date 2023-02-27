import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ETrangThaiThucHien, MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc } from '@/utils/constants';
import { Descriptions } from 'antd';
import TableSanPhamDeCuong from '../../XetDuyetDeCuong/components/TableSanPhamDeCuong';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';
const { Item } = Descriptions;

const ThongTinThucHienDeTai = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <>
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái tiếp nhận minh chứng</span>}>
          <b
            style={{
              color:
                MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc?.[
                  record?.trangThaiThucHien ?? ETrangThaiThucHien.CHUA_TIEP_NHAN
                ],
            }}
          >
            {record?.trangThaiThucHien ?? ETrangThaiThucHien.CHUA_TIEP_NHAN}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp đề xuất nghiệm thu</span>}>
          <b style={{ color: record?.lockThucHien ? '#28a745' : '#dc3545' }}>
            {record?.lockThucHien ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={3} label={<span style={labelStyle}>Ghi chú tiếp nhận</span>}>
          {record?.commentThucHien}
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
    </>
  );
};

export default ThongTinThucHienDeTai;
