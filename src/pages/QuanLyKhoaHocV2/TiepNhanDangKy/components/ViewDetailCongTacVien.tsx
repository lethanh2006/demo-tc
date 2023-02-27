import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Descriptions } from 'antd';
const { Item } = Descriptions;

const ViewDeTailCongTacVien = (props: {
  fieldName: 'CongTacVien' | 'ThanhVienHoiDong' | 'ThanhVienThamDu';
  record: DeTaiKHCN.ThanhVienKHCN;
}) => {
  const { record } = props;
  return (
    <Descriptions column={{ xs: 2, sm: 2, md: 4, lg: 6, xl: 6, xxl: 6 }}>
      <Item label={<b>Họ và tên</b>} span={2}>
        {record?.ten}
      </Item>
      <Item label={<b>Mã định danh</b>} span={2}>
        {record?.maDinhDanh}
      </Item>

      <Item label={<b>Đơn vị</b>} span={2}>
        {record?.maDonVi} - {record?.tenDonVi}
      </Item>
      <Item label={<b>Chức vụ</b>} span={2}>
        {record?.chucVu}
      </Item>
      {props.fieldName === 'ThanhVienHoiDong' && (
        <Item label={<b>Chức vụ hội đồng</b>} span={2}>
          {record?.chucVuHoiDong}
        </Item>
      )}
      <Item label={<b>Học hàm</b>} span={2}>
        {record?.hocHam}
      </Item>
      <Item label={<b>Học vị</b>} span={2}>
        {record?.hocVi}
      </Item>
      <Item label={<b>Email</b>} span={2}>
        {record?.email}
      </Item>
      <Item label={<b>Số điện thoại</b>} span={2}>
        {record?.soDienThoai}
      </Item>
      <Item label={<b>Địa chỉ</b>} span={6}>
        {record?.diaChi}
      </Item>
    </Descriptions>
  );
};

export default ViewDeTailCongTacVien;
