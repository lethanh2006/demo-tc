import {
  ColorTrangThai,
  EKetQuaDuyet,
  ELoaiCongTrinhKhoaHoc,
  ELoaiHinhNCKHSV,
} from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableGiaiThuong from '../components/TableGiaiThuong';
import TableMinhChung from '../components/TableMinhChung';
import TableSanPham from '../components/TableSanPham';
import TableThanhVien from '../components/TableThanhVien';
import ViewNCKH from '../components/ViewNCKH';
import TableSinhVienNCKH from './components/TableSinhVienNCKH';
const { Item } = Descriptions;

const ViewNCKHHSSV = (props: { getData: any }) => {
  const { record } = useModel('khaibaonckh');

  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Thời gian kê khai</span>}>
            {moment(record?.createdAt).format('HH:mm DD/MM/YYYY')}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Kết quả duyệt</span>}>
            <Tag color={ColorTrangThai[record?.ketQuaDuyet ?? EKetQuaDuyet.CHUA_DUYET]}>
              {record?.ketQuaDuyet}
            </Tag>
          </Item>
          <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Ghi chú xử lý</span>}>
            <div style={{ color: 'red' }}>{record?.ghiChuDuyet ?? 'Không có ghi chú'}</div>
          </Item>

          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Loại hình NCKH sinh viên</span>}
          >
            {record?.khaiBaoNCKH?.loaiHinhNCKHSV}
          </Item>

          <Item
            span={4}
            label={
              <span style={{ fontWeight: 'bold' }}>
                {record?.khaiBaoNCKH?.loaiHinhNCKHSV === ELoaiHinhNCKHSV.CUOC_THI_KHAC
                  ? 'Tên cuộc thi'
                  : 'Tên đề tài'}
              </span>
            }
          >
            {record?.khaiBaoNCKH?.tenSanPhamNCKH}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số lượng thành viên</span>}>
            {record?.khaiBaoNCKH?.danhSachNguoiHoc.length}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Ngôn ngữ</span>}>
            {record?.khaiBaoNCKH?.ngonNgu}
          </Item>
          <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Loại hình NCKH SV</span>}>
            {record?.khaiBaoNCKH?.loaiHinhNCKHSV}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Thời gian thực hiện</span>}>
            {moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('YYYY') ===
            moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc).format('YYYY')
              ? moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('YYYY')
              : `${moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('YYYY')} đến
                ${moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc).format('YYYY')}`}
          </Item>
          <Item
            span={4}
            label={
              <span style={{ fontWeight: 'bold' }}>Nộp để tham dự giải thưởng cấp đơn vị</span>
            }
          >
            {record?.khaiBaoNCKH?.isThamDuGiaiThuongCapDonVi ? 'Có' : 'Không'}
          </Item>
        </Descriptions>
        <br />
        <Descriptions>
          <Item
            span={6}
            label={
              <span style={{ fontWeight: 'bold' }}>Danh sách sinh viên là thành viên chính</span>
            }
          >
            {' '}
          </Item>
        </Descriptions>
        <TableSinhVienNCKH mode="view" />
        <br />
        <Descriptions>
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Danh sách giảng viên hướng dẫn cùng</span>}
          >
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS} />
        <br />
        <Descriptions>
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Danh sách sản phẩm đạt được</span>}
          >
            {' '}
          </Item>
        </Descriptions>
        <TableSanPham mode="view" />
        <br />
        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách giải thưởng</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableGiaiThuong mode="view" />
        <br />
        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách minh chứng</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableMinhChung mode="view" />
        <br />
      </div>
    </ViewNCKH>
  );
};

export default ViewNCKHHSSV;
