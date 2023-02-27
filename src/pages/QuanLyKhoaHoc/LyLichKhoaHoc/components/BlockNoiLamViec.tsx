import { Descriptions } from 'antd';
import { useModel } from 'umi';
const { Item } = Descriptions;
const BlockNoiLamViec = () => {
  const { recordLyLich } = useModel('lylichkhoahoc');

  return (
    <>
      <Descriptions style={{ padding: '0px 10px' }} layout="horizontal">
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Tên tổ chức</span>}>
          {recordLyLich?.noiLamViec?.tenToChuc ?? ''}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Tên người lãnh đạo</span>}>
          {recordLyLich?.noiLamViec?.tenNguoiLanhDao ?? ''}
        </Item>
        <Item
          span={1}
          label={<span style={{ fontWeight: 'bold' }}>Điện thoại người lãnh đạo</span>}
        >
          {recordLyLich?.noiLamViec?.dienThoaiNguoiLanhDao}
        </Item>

        <Item span={3} label={<span style={{ fontWeight: 'bold' }}>Địa chỉ tổ chức</span>}>
          {recordLyLich?.noiLamViec?.diaChi}
        </Item>
      </Descriptions>
    </>
  );
};

export default BlockNoiLamViec;
