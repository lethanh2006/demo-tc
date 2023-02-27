import {
  ColorTrangThai,
  EKetQuaDuyet,
  ELoaiCongTrinhKhoaHoc,
  ELoaiHinhDeTaiNhiemVu,
} from '@/utils/constants';
import { currencyFormat } from '@/utils/utils';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableMinhChung from '../components/TableMinhChung';
import TableThanhVien from '../components/TableThanhVien';
import TableTrangThaiNghiemThu from '../components/TableTrangThaiNghiemThu';
import ViewNCKH from '../components/ViewNCKH';
import TableSinhVienNCKH from '../NCKHCuaSinhVienHocVien/components/TableSinhVienNCKH';
const { Item } = Descriptions;

const ViewDeTai = (props: { getData?: any }) => {
  const { record } = useModel('khaibaonckh');
  const isBaoCaoChuyenDe = record?.khaiBaoNCKH?.loaiHinh === ELoaiHinhDeTaiNhiemVu.BCCD;
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Tên đề tài/nhiệm vụ KHCN</span>}
          >
            {record?.khaiBaoNCKH?.tenSanPhamNCKH}
          </Item>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Thời gian kê khai</span>}>
            {moment(record?.createdAt).format('HH:mm DD/MM/YYYY')}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Kết quả duyệt</span>}>
            <Tag color={ColorTrangThai[record?.ketQuaDuyet ?? EKetQuaDuyet.CHUA_DUYET]}>
              {record?.ketQuaDuyet}
            </Tag>
          </Item>
          {record?.ghiChuDuyet && (
            <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Ghi chú xử lý</span>}>
              <div style={{ color: 'red' }}>{record?.ghiChuDuyet ?? 'Không có ghi chú'}</div>
            </Item>
          )}
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Giai đoạn</span>}>
            {record?.khaiBaoNCKH?.giaiDoan}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Trạng thái</span>}>
            {record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu
              ? 'Đã nghiệm thu'
              : 'Đang thực hiện'}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Loại hình</span>}>
            {record?.khaiBaoNCKH?.loaiHinh}
          </Item>

          {!isBaoCaoChuyenDe && (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Mã số</span>}>
              {record?.khaiBaoNCKH?.maSo}
            </Item>
          )}
          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Đơn vị chủ trì nhiệm vụ</span>}
          >
            {record?.khaiBaoNCKH?.coQuanChuTriNhiemVu}
          </Item>
          {!isBaoCaoChuyenDe && (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Cấp quản lý</span>}>
              {record?.khaiBaoNCKH?.capQuanLy}
            </Item>
          )}
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số lượng thành viên</span>}>
            {record?.khaiBaoNCKH?.danhSachThanhVien.length}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Thời gian thực hiện</span>}>
            {`${moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('MM/YYYY')} đến
                ${moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc).format('MM/YYYY')}`}
          </Item>
          {record?.khaiBaoNCKH?.thoiGianGiaHan1BatDau && (
            <Item
              span={2}
              label={<span style={{ fontWeight: 'bold' }}>Thời gian gia hạn lần 1</span>}
            >
              {`${moment(record?.khaiBaoNCKH?.thoiGianGiaHan1BatDau).format('MM/YYYY')} đến
                ${moment(record?.khaiBaoNCKH?.thoiGianGiaHan1KetThuc).format('MM/YYYY')}`}
            </Item>
          )}
          {record?.khaiBaoNCKH?.thoiGianGiaHan2BatDau && (
            <Item
              span={2}
              label={<span style={{ fontWeight: 'bold' }}>Thời gian gia hạn lần 2</span>}
            >
              {`${moment(record?.khaiBaoNCKH?.thoiGianGiaHan2BatDau).format('MM/YYYY')} đến
                ${moment(record?.khaiBaoNCKH?.thoiGianGiaHan2KetThuc).format('MM/YYYY')}`}
            </Item>
          )}
        </Descriptions>
        {/* <Descriptions>
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Đơn vị phối hợp thực hiện</span>}
          >
            {' '}
          </Item>
        </Descriptions>
        <TableDonViPhoiHop mode="view" />
        <br /> */}
        {record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu && (
          <>
            <Descriptions>
              <Item
                span={6}
                label={<span style={{ fontWeight: 'bold' }}>Thông tin nghiệm thu</span>}
              >
                {' '}
              </Item>
            </Descriptions>
            <TableTrangThaiNghiemThu mode="view" />
            <br />
          </>
        )}

        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách thành viên</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN} />
        <br />
        {record?.khaiBaoNCKH?.loaiHinh === ELoaiHinhDeTaiNhiemVu.HUONG_DAN_DE_TAI_SINH_VIEN && (
          <>
            <Descriptions>
              <Item
                span={6}
                label={
                  <span style={{ fontWeight: 'bold' }}>Danh sách sinh viên tham gia thực hiện</span>
                }
              >
                {' '}
              </Item>
            </Descriptions>
            <TableSinhVienNCKH mode="view" />
            <br />
          </>
        )}
        {/* <Descriptions>
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Danh sách sản phẩm đạt được</span>}
          >
            {' '}
          </Item>
        </Descriptions>
        <TableSanPham mode="view" /> */}
        {/* <br />
        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách giải thưởng</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableGiaiThuong mode="view" /> */}
        {/* <br /> */}
        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách minh chứng</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableMinhChung mode="view" />
        <br />
        {
          <Descriptions>
            <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Kinh phí thực hiện</span>}>
              {record?.khaiBaoNCKH?.khenThuong?.giaTien
                ? `${currencyFormat(record?.khaiBaoNCKH?.khenThuong?.giaTien ?? 0)} ${
                    record?.khaiBaoNCKH?.khenThuong?.menhGia
                  }`
                : 'Không có'}
            </Item>
          </Descriptions>
        }
      </div>
    </ViewNCKH>
  );
};

export default ViewDeTai;
