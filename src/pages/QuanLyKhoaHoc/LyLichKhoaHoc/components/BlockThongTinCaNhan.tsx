import data from '@/utils/data';
import { Descriptions } from 'antd';
import moment from 'moment';
const { Item } = Descriptions;
const BlockThongTinCaNhan = (props: { record?: Login.Profile }) => {
  const { record: currentUser } = props;
  return (
    <>
      <Descriptions style={{ padding: '0px 10px' }} layout="horizontal">
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Họ và tên</span>}>
          {currentUser?.hoDem} {currentUser?.ten}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Ngày sinh</span>}>
          {currentUser?.ngaySinh
            ? moment(currentUser?.ngaySinh).format('DD/MM/YYYY')
            : 'Chưa cập nhật'}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Giới tính</span>}>
          {currentUser?.gioiTinh ? data?.gioiTinh[currentUser?.gioiTinh] : 'Chưa cập nhật'}
        </Item>

        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Số điện thoại</span>}>
          {currentUser?.soDienThoai ?? 'Chưa cập nhật'}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Email</span>}>
          {currentUser?.email ?? 'Chưa cập nhật'}
        </Item>
      </Descriptions>
    </>
  );
};

export default BlockThongTinCaNhan;
