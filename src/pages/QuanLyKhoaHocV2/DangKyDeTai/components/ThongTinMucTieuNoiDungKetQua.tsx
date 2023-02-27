import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Descriptions } from 'antd';

const { Item } = Descriptions;

const ThongTinMucTieuNoiDungKetQua = (props: { record: DeTaiKHCN.Record; index: number }) => {
  const { index, record } = props;

  const labelStyle = {
    fontWeight: 'bold',
  };

  const labelChildrenStyle = {
    fontWeight: 'bold',
    marginLeft: 16,
  };

  return (
    <Descriptions>
      <Item
        span={3}
        label={<span style={labelStyle}>{index}. Mục tiêu, nội dung và kết quả nhiệm vụ KHCN</span>}
      >
        {''}
      </Item>

      <Item span={3} label={<span style={labelChildrenStyle}>a. Mục tiêu</span>}>
        <div dangerouslySetInnerHTML={{ __html: record.dangKyKhcn.mucTieuDeTai }} />
      </Item>
      <Item span={3} label={<span style={labelChildrenStyle}>b. Nội dung</span>}>
        <div dangerouslySetInnerHTML={{ __html: record.dangKyKhcn.noiDungDeTai }} />
      </Item>
      <Item span={3} label={<span style={labelChildrenStyle}>c. Kết quả</span>}>
        <div dangerouslySetInnerHTML={{ __html: record.dangKyKhcn.ketQuaDeTai }} />
      </Item>
    </Descriptions>
  );
};

export default ThongTinMucTieuNoiDungKetQua;
