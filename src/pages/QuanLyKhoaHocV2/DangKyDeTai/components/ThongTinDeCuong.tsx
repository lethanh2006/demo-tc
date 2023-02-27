import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Setting } from '@/utils/constants';
import { currencyFormat } from '@/utils/utils';
import { Descriptions } from 'antd';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import TableDuToanKinhPhi from '../../XetDuyetDeCuong/components/TableDuToanKinhPhi';
import TableSanPhamDangI from '../../XetDuyetDeCuong/components/TableSanPhamDangI';
import TableSanPhamDangII from '../../XetDuyetDeCuong/components/TableSanPhamDangII';
import TableSanPhamDeCuong from '../../XetDuyetDeCuong/components/TableSanPhamDeCuong';
import TableTimelineDeCuong from '../../XetDuyetDeCuong/components/TableTimeline';
import ThongTinChuTriNhiemVu from './ThongTinChuTriNhiemVu';
import ThongTinMucTieuNoiDungKetQua from './ThongTinMucTieuNoiDungKetQua';

const { Item } = Descriptions;

const ThongTinDeCuong = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const labelStyle = {
    fontWeight: 'bold',
  };

  const labelChildrenStyle = {
    fontWeight: 'bold',
    marginLeft: 16,
  };

  let index = 1;

  return (
    <>
      <Descriptions>
        <Item span={3} label={<span style={labelStyle}>{index++}. Tên nhiệm vụ KHCN</span>}>
          {record?.dangKyKhcn?.ten}
        </Item>
        <Item span={3} label={<span style={labelStyle}>{index++}. Thuộc lĩnh vực</span>}>
          {record?.dangKyKhcn?.thuocLinhVuc}
        </Item>
      </Descriptions>

      <ThongTinMucTieuNoiDungKetQua index={index++} record={record} />

      <Descriptions>
        <Item span={3} label={<span style={labelStyle}>{index++}. Kinh phí dự trù</span>}>
          {currencyFormat(record?.dangKyKhcn?.kinhPhi?.kinhPhi ?? 0)}{' '}
          {record.dangKyKhcn.kinhPhi.menhGia}
        </Item>
        <Item span={3} label={<span style={labelStyle}>{index++}. Cấp quản lý nhiệm vụ KHCN</span>}>
          {Setting.tenTruong}
        </Item>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Đơn vị chủ trì nhiệm vụ KHCN</span>}
        >
          {record.dangKyKhcn.donViChuTri}
        </Item>

        <Item span={3} label={<span style={labelStyle}>{index++}. Cơ quan phối hợp (nếu có)</span>}>
          {record.dangKyKhcn.coQuanPhoiHop}
        </Item>
      </Descriptions>

      <ThongTinChuTriNhiemVu index={index++} record={record} />
      <Descriptions>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Những người tham gia thực hiện</span>}
        >
          {''}
        </Item>
      </Descriptions>
      <TableCongTacVien mode="view" fieldName="CongTacVien" modelName="detaikhcn" />

      <Descriptions>
        <Item
          span={3}
          label={
            <span style={labelStyle}>
              {index++}. Sơ lược tình hình nghiên cứu, điều tra trong nước, ngoài nước
            </span>
          }
        >
          {''}
        </Item>

        <Item
          span={3}
          label={<span style={labelChildrenStyle}>a. Sơ lược tình hình nghiên cứu</span>}
        >
          {''}
        </Item>

        <Item span={3} label={<span style={{ ...labelStyle, marginLeft: 32 }}>+ Trong nước</span>}>
          <div
            dangerouslySetInnerHTML={{
              __html:
                record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.soLuocTinhHinhNghienCuuTrongNuoc ||
                record?.deCuongKhcn?.soLuocTinhHinhNghienCuuTrongNuoc,
            }}
          />
        </Item>
        <Item span={3} label={<span style={{ ...labelStyle, marginLeft: 32 }}>+ Ngoài nước</span>}>
          <div
            dangerouslySetInnerHTML={{
              __html:
                record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.soLuocTinhHinhNghienCuuNgoaiNuoc ||
                record?.deCuongKhcn?.soLuocTinhHinhNghienCuuNgoaiNuoc,
            }}
          />
        </Item>

        <Item
          span={3}
          label={
            <span style={labelChildrenStyle}>
              b. Nhu cầu thực tế và khả năng áp dụng kết quả đề tài KHCN
            </span>
          }
        >
          <div
            dangerouslySetInnerHTML={{
              __html:
                record?.xetDuyetKhcnTemp?.ketQuaDeCuong?.nhuCauThucTeKhaNangApDung ||
                record?.deCuongKhcn?.nhuCauThucTeKhaNangApDung,
            }}
          />
        </Item>
      </Descriptions>
      <Descriptions>
        <Item
          span={3}
          label={<span style={labelStyle}>{index++}. Sản phẩm giao nộp của nhiệm vụ KHCN</span>}
        >
          {''}
        </Item>
        <Item span={3} label={<span style={labelChildrenStyle}>a. Kết quả sản phẩm</span>}>
          {''}
        </Item>
      </Descriptions>
      <TableSanPhamDeCuong phase="DeCuong" mode="view" />
      <br />
      <Descriptions>
        <Item
          span={2}
          label={
            <span style={labelChildrenStyle}>
              b. Yêu cầu kỹ thuật, chi tiết chất lượng đối với sản phẩm (dạng I)
            </span>
          }
        >
          {''}
        </Item>
      </Descriptions>
      <TableSanPhamDangI />
      <br />
      <Descriptions>
        <Item
          span={3}
          label={
            <span style={labelChildrenStyle}>
              c. Yêu cầu khoa học, kinh tế xã hội đối với sản phẩm (dạng II, III)
            </span>
          }
        >
          {''}
        </Item>
      </Descriptions>
      <TableSanPhamDangII />
      <br />
      <Descriptions>
        <Item
          span={3}
          label={
            <span style={labelStyle}>
              {index++}. Tiến độ thực hiện các nội dung, nhu cầu kinh phí từng giai đoạn và dự toán
              kinh phí theo các khoản chi
            </span>
          }
        >
          {''}
        </Item>
        <Item
          span={3}
          label={
            <span style={labelChildrenStyle}>
              a. Tiến độ thực hiện, nhu cầu kinh phí theo từng giai đoạn
            </span>
          }
        >
          {''}
        </Item>
      </Descriptions>
      <TableTimelineDeCuong phase="DeCuong" type="TimelineDeCuong" mode="view" />
      <br />
      <Descriptions>
        <Item
          span={3}
          label={<span style={labelChildrenStyle}>b. Dự toán kinh phí theo các khoản chi</span>}
        >
          {''}
        </Item>
      </Descriptions>
      <TableDuToanKinhPhi mode="view" />
      <br />
    </>
  );
};

export default ThongTinDeCuong;
