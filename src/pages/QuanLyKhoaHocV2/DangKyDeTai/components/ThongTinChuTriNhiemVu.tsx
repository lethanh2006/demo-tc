import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Descriptions } from 'antd';

const { Item } = Descriptions;

const ThongTinChuTriNhiemVu = (props: { record: DeTaiKHCN.Record; index: number }) => {
  const labelStyle = {
    fontWeight: 'bold',
  };

  const { record } = props;

  return (
    <Descriptions>
      <Item span={3} label={<span style={labelStyle}>{props.index}. Chủ trì nhiệm vụ KHCN</span>}>
        {''}
      </Item>
      <Item span={1} label={<span>Họ và tên</span>}>
        {record?.dangKyKhcn.chuTriDeTai.ten}
      </Item>
      <Item span={1} label={<span>Mã định danh</span>}>
        {record?.dangKyKhcn.chuTriDeTai.maDinhDanh}
      </Item>
      <Item span={1} label={<span>Mã đơn vị</span>}>
        {record?.dangKyKhcn.chuTriDeTai.maDonVi}
      </Item>
      <Item span={1} label={<span>Tên đơn vị</span>}>
        {record?.dangKyKhcn.chuTriDeTai.tenDonVi}
      </Item>
      <Item span={1} label={<span>Chức vụ</span>}>
        {record?.dangKyKhcn.chuTriDeTai.chucVu !== 'false'
          ? record?.dangKyKhcn.chuTriDeTai.chucVu
          : ''}
      </Item>
      <Item span={1} label={<span>Số điện thoại</span>}>
        {record?.dangKyKhcn.chuTriDeTai.soDienThoai}
      </Item>
      <Item span={3} label={<span>Địa chỉ công tác</span>}>
        {record?.dangKyKhcn.chuTriDeTai.diaChi}
      </Item>
    </Descriptions>
  );
};

export default ThongTinChuTriNhiemVu;
