import { ColorTrangThai, EKetQuaDuyet, ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableMinhChung from '../components/TableMinhChung';
import TableThanhVien from '../components/TableThanhVien';
import TableTrangThaiNghiemThu from '../components/TableTrangThaiNghiemThu';
import ViewNCKH from '../components/ViewNCKH';
import TableChuongSach from './components/TableChuongSach';
const { Item } = Descriptions;

const ViewBienSoanSach = (props: { getData?: any }) => {
  const { record } = useModel('khaibaonckh');
  let loaiNXB = 'Nhà xuất bản trong nước';
  if (record?.khaiBaoNCKH?.isNxbQuocTe === true && record?.khaiBaoNCKH?.isNxbUyTin === true) {
    loaiNXB = 'Nhà xuất bản quốc tế có uy tín';
  } else if (
    record?.khaiBaoNCKH?.isNxbQuocTe === true &&
    record?.khaiBaoNCKH?.isNxbUyTin === false
  ) {
    loaiNXB = 'Nhà xuất bản quốc tế';
  }
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên sách</span>}>
            {record?.khaiBaoNCKH?.url ? (
              <a target="_blank" href={record?.khaiBaoNCKH?.url} rel="noreferrer">
                {record?.khaiBaoNCKH?.tenSanPhamNCKH}
              </a>
            ) : (
              <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>
            )}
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

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Giai đoạn viết sách</span>}>
            {record?.khaiBaoNCKH?.giaiDoan}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Loại sách</span>}>
            {record?.khaiBaoNCKH?.loaiSach}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Ngôn ngữ</span>}>
            {record?.khaiBaoNCKH?.ngonNgu}
          </Item>
          {/* <Item
            span={2}
            label={
              <span style={{ fontWeight: 'bold' }}>Sách do tác giả tự bỏ kinh phí xuất bản</span>
            }
          >
            {record?.khaiBaoNCKH?.isTuXuatBan ? 'Có' : 'Không'}
          </Item> */}
          {/* <Item
            span={2}
            label={
              <span style={{ fontWeight: 'bold' }}>Sách/giáo trình do nhà trường đặt hàng</span>
            }
          >
            {record?.khaiBaoNCKH?.isNhaTruongDatHang ? 'Có' : 'Không'}
          </Item> */}
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>NXB</span>}>
            {loaiNXB}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Tên NXB</span>}>
            {record?.khaiBaoNCKH?.tenNhaXb}
          </Item>
          {record?.khaiBaoNCKH?.giayChapNhanDang ? (
            <Item
              span={2}
              label={
                <span style={{ fontWeight: 'bold' }}>
                  Thời gian dự kiến hoặc số báo dự kiến đăng
                </span>
              }
            >
              {record?.khaiBaoNCKH?.namChapNhanDang}
            </Item>
          ) : (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Năm xuất bản</span>}>
              {moment(record?.khaiBaoNCKH?.thoiGianXuatBan).format('YYYY')}
            </Item>
          )}
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số VB xác nhận SD sách</span>}>
            {record?.khaiBaoNCKH?.soVanBanXacNhanSuDungSach}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Chỉ số ISBN</span>}>
            {record?.khaiBaoNCKH?.isbn}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số lưu chiểu</span>}>
            {record?.khaiBaoNCKH?.soLuuChieu}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số lượng tác giả</span>}>
            {record?.khaiBaoNCKH?.danhSachThanhVien.length}
          </Item>

          {record?.khaiBaoNCKH?.isNhaTruongDatHang && (
            <Item
              span={2}
              label={<span style={{ fontWeight: 'bold' }}>Trạng thái nghiệm thu</span>}
            >
              {record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu}
            </Item>
          )}
        </Descriptions>

        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách tác giả</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH} />
        <br />

        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách chương sách</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableChuongSach mode="view" />
        <br />
        {record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu && (
          <>
            <Descriptions>
              <Item
                span={6}
                label={<span style={{ fontWeight: 'bold' }}>Trạng thái nghiệm thu</span>}
              >
                {' '}
              </Item>
            </Descriptions>
            <TableTrangThaiNghiemThu mode="view" />
            <br />
          </>
        )}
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

export default ViewBienSoanSach;
