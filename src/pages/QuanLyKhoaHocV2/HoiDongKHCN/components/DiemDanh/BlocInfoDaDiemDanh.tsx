import type { HoiDong } from '@/services/QuanLyKhoaHocV2/HoiDong/typings';
import { ETrangThaiDiemDanhHoiDongQLKH, TagColor } from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';

const BlockInfoDaDiemDanh = (props: { record: HoiDong.Record }) => {
  const { record } = props;
  return (
    <div>
      <div style={{ minWidth: 300, margin: '0 auto' }}>
        <Descriptions bordered column={{ xs: 2, sm: 2, md: 4, lg: 4, xl: 4, xxl: 4 }}>
          <Descriptions.Item span={2} label={<b>Đã điểm danh vào lúc</b>}>
            <Tag color={TagColor.BLUE.color} style={{ color: TagColor.BLUE.text }}>
              {moment(record.thoiGianDiemDanh).format('DD/MM/YYYY HH:mm')}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item span={2} label={<b>Tổng số thành viên hội đồng</b>}>
            {record?.danhSachThanhVien?.length ?? 0}
          </Descriptions.Item>
          <Descriptions.Item span={2} label={<b>Số lượng có mặt</b>}>
            {' '}
            {
              record?.danhSachThanhVien?.filter(
                (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.CO_MAT,
              ).length
            }{' '}
            đồng chí
          </Descriptions.Item>
          <Descriptions.Item span={2} label={<b>Số lượng vắng có phép</b>}>
            {
              record?.danhSachThanhVien?.filter(
                (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_CO_PHEP,
              ).length
            }{' '}
            đồng chí
          </Descriptions.Item>
          <Descriptions.Item span={2} label={<b>Số lượng vắng không phép</b>}>
            {
              record?.danhSachThanhVien?.filter(
                (item) => item.trangThaiDiemDanh === ETrangThaiDiemDanhHoiDongQLKH.VANG_KHONG_PHEP,
              ).length
            }{' '}
            đồng chí
          </Descriptions.Item>
        </Descriptions>
      </div>
    </div>
  );
};

export default BlockInfoDaDiemDanh;
