import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ELoaiDeTai } from '@/utils/constants';
import { Descriptions } from 'antd';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';
import ThongTinChuTriNhiemVu from './ThongTinChuTriNhiemVu';
import ThongTinMucTieuNoiDungKetQua from './ThongTinMucTieuNoiDungKetQua';
import ThongTinThoiGianVaKinhPhi from './ThongTinThoiGianVaKinhPhi';

const { Item } = Descriptions;

const ThongTinDeTaiCD = (props: { record: DeTaiKHCN.Record }) => {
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
        <Item
          span={
            record?.dangKyKhcn?.loaiDeTai === ELoaiDeTai.C && record?.dangKyKhcn?.mucDoDeTai ? 2 : 3
          }
          label={<span style={labelStyle}>{index++}. Thuộc lĩnh vực</span>}
        >
          {record?.dangKyKhcn?.thuocLinhVuc}
        </Item>
        {record?.dangKyKhcn?.loaiDeTai === ELoaiDeTai.C && record?.dangKyKhcn?.mucDoDeTai && (
          <Item span={1} label={<span style={labelStyle}>{index++}. Là đề tài</span>}>
            {record?.dangKyKhcn?.mucDoDeTai}
          </Item>
        )}
      </Descriptions>
      <ThongTinMucTieuNoiDungKetQua index={index++} record={record} />
      <Descriptions>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Đơn vị chủ trì nhiệm vụ NCKH</span>}
        >
          {record?.dangKyKhcn?.donViChuTri}
        </Item>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Cơ quan quản lý nhiệm vụ KHCN</span>}
        >
          {record?.dangKyKhcn?.coQuanQuanLy}
        </Item>
        <Item
          span={3}
          label={
            <span style={labelStyle}>{index++}. Cơ quan phối hợp thực hiện nhiệm vụ KHCN</span>
          }
        >
          {record?.dangKyKhcn?.coQuanPhoiHop}
        </Item>
      </Descriptions>
      <ThongTinChuTriNhiemVu index={index++} record={record} />
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>{index++}. Danh sách thành viên</span>}>
          {''}
        </Item>
      </Descriptions>
      <TableCongTacVien mode="view" fieldName="CongTacVien" modelName="detaikhcn" />
      <br />
      <Descriptions layout="vertical">
        <Item
          span={3}
          label={
            <span style={labelStyle}>
              {index++}. Sự cần thiết nghiên cứu, yêu cầu thực tế, khả năng áp dụng
            </span>
          }
        >
          <span dangerouslySetInnerHTML={{ __html: record?.dangKyKhcn?.tinhCanThietVaMoi ?? '' }} />
        </Item>
      </Descriptions>
      <Descriptions>
        <Item
          span={2}
          label={
            <span style={labelStyle}>
              {index++}. Nội dung nghiên cứu và nhu cầu kinh phí thực hiện tương ứng
            </span>
          }
        >
          {''}
        </Item>
      </Descriptions>
      <TableTimelineDeCuong phase="DeCuong" mode="view" type="NoiDungNghienCuu" />
      <br />
      <ThongTinThoiGianVaKinhPhi index={index++} record={record} />
    </>
  );
};

export default ThongTinDeTaiCD;
