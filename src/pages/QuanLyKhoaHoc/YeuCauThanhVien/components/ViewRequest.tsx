import type { RequestThanhVien } from '@/services/QuanLyKhoaHoc/RequestThanhVien/typings';
import {
  MapKeyColorTrangThaiDuyetThanhVien,
  MapKeyColorTypeRequestThanhVien,
} from '@/utils/constants';
import { Descriptions, Tag } from 'antd';

const { Item } = Descriptions;

const ViewRequest = (props: { record: RequestThanhVien.Record }) => {
  const { record } = props;
  return (
    <Descriptions column={{ xs: 3, sm: 3, md: 6, lg: 6, xl: 6, xxl: 6 }}>
      <Item span={3} label="Người tạo">
        {record.nguoiTao.hoVaTen} ({record.nguoiTao.maDinhDanh})
      </Item>

      <Item span={3} label="Người khai báo">
        {record.nguoiKhaiBao.hoVaTen} ({record.nguoiKhaiBao.maDinhDanh})
      </Item>

      <Item span={6} label="Tên công trình">
        {record.tenCongTrinh}
      </Item>
      <Item span={6} label="Loại công trình">
        {record.danhMucNCKH}
      </Item>
      <Item span={3} label="Loại yêu cầu">
        <Tag color={MapKeyColorTypeRequestThanhVien[record.type]}>{record.type}</Tag>
      </Item>
      <Item span={3} label="Trạng thái">
        <Tag color={MapKeyColorTrangThaiDuyetThanhVien[record.trangThaiDuyetThanhVien]}>
          {record.trangThaiDuyetThanhVien}
        </Tag>
      </Item>
      <Item span={6} label="Ghi chú yêu cầu">
        {record.yeuCau}
      </Item>
      <Item span={6} label="Ghi chú duyệt">
        {record.lyDoDuyet}
      </Item>
    </Descriptions>
  );
};

export default ViewRequest;
