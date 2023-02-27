import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Descriptions } from 'antd';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import ThongTinChuTriNhiemVu from './ThongTinChuTriNhiemVu';
import ThongTinMucTieuNoiDungKetQua from './ThongTinMucTieuNoiDungKetQua';
import ThongTinThoiGianVaKinhPhi from './ThongTinThoiGianVaKinhPhi';

const { Item } = Descriptions;

const ThongTinDeTaiAB = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const labelStyle = {
    fontWeight: 'bold',
  };

  let index = 1;

  return (
    <>
      <Descriptions>
        <Item span={3} label={<span style={labelStyle}>{index++}. Tên nhiệm vụ KHCN</span>}>
          {record?.dangKyKhcn.ten}
        </Item>
      </Descriptions>
      <ThongTinChuTriNhiemVu index={index++} record={record} />
      <Descriptions>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Tính cần thiết và tính mới</span>}
        >
          <span dangerouslySetInnerHTML={{ __html: record?.dangKyKhcn?.tinhCanThietVaMoi ?? '' }} />
        </Item>
      </Descriptions>
      <ThongTinMucTieuNoiDungKetQua index={index++} record={record} />
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>{index++}. Danh sách thành viên</span>}>
          {''}
        </Item>
      </Descriptions>
      <TableCongTacVien mode="view" fieldName="CongTacVien" modelName="detaikhcn" />
      <br />
      <ThongTinThoiGianVaKinhPhi index={index++} record={record} />
    </>
  );
};

export default ThongTinDeTaiAB;
