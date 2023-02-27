import {
  ColorTrangThai,
  EKetQuaDuyet,
  ELoaiCongTrinhKhoaHoc,
  EPhamViBaiBao,
} from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableMinhChung from '../components/TableMinhChung';
import TableThanhVien from '../components/TableThanhVien';
import ViewNCKH from '../components/ViewNCKH';
const { Item } = Descriptions;

const ViewBaiVietHoiThaoKhoaHoc = (props: { getData?: any }) => {
  const { record } = useModel('khaibaonckh');
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên bài viết</span>}>
            {record?.khaiBaoNCKH?.tenSanPhamNCKH}
          </Item>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên hội nghị, hội thảo</span>}>
            {record?.khaiBaoNCKH?.tenHoiThao}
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

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Phân loại</span>}>
            {record?.khaiBaoNCKH?.phamVi}
          </Item>
          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Được báo cáo tại hội nghị hội thảo</span>}
          >
            {record?.khaiBaoNCKH?.isBaoCaoTaiHNHT ? 'Có' : 'Không'}
          </Item>
          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Tính điểm theo QĐ của HĐCDGSNN</span>}
          >
            {record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN ? 'Có' : 'Không'}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Phản biện</span>}>
            {record?.khaiBaoNCKH?.isPhanBien ? 'Có' : 'Không'}
          </Item>

          {record?.khaiBaoNCKH?.phamVi === EPhamViBaiBao.TRONG_NUOC && (
            <>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Cấp quản lý</span>}>
                {record?.khaiBaoNCKH?.capQuanLy}
              </Item>
            </>
          )}

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Thời gian tổ chức</span>}>
            {record?.khaiBaoNCKH?.thoiGianToChuc
              ? moment(record?.khaiBaoNCKH?.thoiGianToChuc).format('DD/MM/YYYY')
              : ''}
          </Item>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Địa điểm tổ chức</span>}>
            {record?.khaiBaoNCKH?.diaDiemToChuc}
          </Item>

          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Đơn vị tổ chức</span>}>
            {record?.khaiBaoNCKH?.donViToChuc}
          </Item>
          <Item span={4} label={<span style={{ fontWeight: 'bold' }}>Tên kỷ yếu hội thảo</span>}>
            {record?.khaiBaoNCKH?.tenKyYeuHoiThao}
          </Item>

          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Tên NXB kỷ yếu hội thảo</span>}
          >
            {record?.khaiBaoNCKH?.tenNhaXb}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>ISBN</span>}>
            {record?.khaiBaoNCKH?.isbn}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Thời gian xuất bản</span>}>
            {record?.khaiBaoNCKH?.thoiGianXuatBan
              ? moment(record.khaiBaoNCKH.thoiGianXuatBan).format('MM/YYYY')
              : ''}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Trang</span>}>
            {record?.khaiBaoNCKH?.trang}
          </Item>
          {record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN && (
            <Item
              span={4}
              label={<span style={{ fontWeight: 'bold' }}>Ngành tính điểm của HĐGSNN</span>}
            >
              {record?.khaiBaoNCKH?.tenNganhDuocTinhDiem}
            </Item>
          )}
          {record?.khaiBaoNCKH?.tuongUngDeTaiNCKH && (
            <Item
              span={4}
              label={<span style={{ fontWeight: 'bold' }}>Tương ứng với đề tài NCKH</span>}
            >
              {record?.khaiBaoNCKH?.tuongUngDeTaiNCKH}
            </Item>
          )}
        </Descriptions>

        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách tác giả</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC} />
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

export default ViewBaiVietHoiThaoKhoaHoc;
