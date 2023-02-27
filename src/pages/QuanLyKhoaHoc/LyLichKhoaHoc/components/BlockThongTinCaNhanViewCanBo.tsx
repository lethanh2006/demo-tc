import data from '@/utils/data';
import { Descriptions } from 'antd';
const { Item } = Descriptions;
const BlockThongTinCaNhanViewCanBo = (props: { record?: LyLichKhoaHoc.Record }) => {
  const { record: currentUser } = props;
  return (
    <>
      <Descriptions style={{ padding: '0px 10px' }} layout="horizontal">
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Họ và tên</span>}>
          {currentUser?.hoVaTen}
        </Item>
        {/* <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Ngày sinh</span>}>
          {currentUser?.ngaySinh
            ? moment(currentUser?.ngaySinh).format('DD/MM/YYYY')
            : 'Chưa cập nhật'}
        </Item> */}
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Giới tính</span>}>
          {currentUser?.gioiTinh ? data?.gioiTinh[currentUser?.gioiTinh] : 'Chưa cập nhật'}
        </Item>

        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Số điện thoại</span>}>
          {currentUser?.dienThoaiPersonal ?? 'Chưa cập nhật'}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Email</span>}>
          {currentUser?.email ?? 'Chưa cập nhật'}
        </Item>
      </Descriptions>
    </>
  );
};

export default BlockThongTinCaNhanViewCanBo;
