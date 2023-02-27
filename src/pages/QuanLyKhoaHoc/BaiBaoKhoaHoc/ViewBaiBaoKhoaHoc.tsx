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

const ViewBaiBaoKhoaHoc = (props: { getData?: any }) => {
  const { record } = useModel('khaibaonckh');
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên bài báo</span>}>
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

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số tác giả</span>}>
            {record?.khaiBaoNCKH?.soLuongThanhVien ?? 0}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Phân loại</span>}>
            {record?.khaiBaoNCKH?.phamVi}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Giấy chấp nhận đăng</span>}>
            {record?.khaiBaoNCKH?.giayChapNhanDang ? 'Có' : 'Không'}
          </Item>
          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Tính điểm theo QĐ của HĐCDGSNN</span>}
          >
            {record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN ? 'Có' : 'Không'}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Có phản biện</span>}>
            {record?.khaiBaoNCKH?.isPhanBien ? 'Có' : 'Không'}
          </Item>
          <Item
            span={record?.khaiBaoNCKH?.phamVi === EPhamViBaiBao.TRONG_NUOC ? 6 : 4}
            label={<span style={{ fontWeight: 'bold' }}>Tên tạp chí</span>}
          >
            {record?.khaiBaoNCKH?.tenTapChi}
          </Item>
          {record?.khaiBaoNCKH?.phamVi === EPhamViBaiBao.QUOC_TE && (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Loại tạp chí</span>}>
              {record?.khaiBaoNCKH?.loaiTapChi}
            </Item>
          )}

          <Item span={4} label={<span style={{ fontWeight: 'bold' }}>NXB/Đơn vị chủ quản</span>}>
            {record?.khaiBaoNCKH?.tenNhaXb}
          </Item>

          <Item
            span={2}
            label={
              <span style={{ fontWeight: 'bold', maxWidth: 150 }}>
                {record?.khaiBaoNCKH?.giayChapNhanDang
                  ? 'Thời gian/số báo dự kiến đăng'
                  : 'Thời gian xuất bản'}
              </span>
            }
          >
            {record?.khaiBaoNCKH?.giayChapNhanDang
              ? [record?.khaiBaoNCKH?.namChapNhanDang, record?.khaiBaoNCKH.namCnd]
                  .filter((item) => item !== '' && item !== null && item !== undefined)
                  .join(' năm ')
              : moment(record?.khaiBaoNCKH?.thoiGianXuatBan).format('MM/YYYY')}
          </Item>
          {record?.khaiBaoNCKH?.phamVi === EPhamViBaiBao.QUOC_TE ? (
            <>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Xếp loại bài báo</span>}>
                {record?.khaiBaoNCKH?.xepLoaiTapChi}
              </Item>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Chỉ số IF</span>}>
                {record?.khaiBaoNCKH?.chiSoIF}
              </Item>
              <Item
                span={2}
                label={<span style={{ fontWeight: 'bold' }}>Chỉ số trích dẫn bài báo</span>}
              >
                {record?.khaiBaoNCKH?.chiSoTrichDan}
              </Item>
            </>
          ) : (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Cấp quản lý</span>}>
              {record?.khaiBaoNCKH?.capQuanLy}
            </Item>
          )}
          {!record?.khaiBaoNCKH?.giayChapNhanDang && (
            <>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Tập</span>}>
                {record?.khaiBaoNCKH?.tap}
              </Item>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Số</span>}>
                {record?.khaiBaoNCKH?.so}
              </Item>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Trang</span>}>
                {record?.khaiBaoNCKH?.trang}
              </Item>
            </>
          )}
          {record?.khaiBaoNCKH?.isTinhDiemTheoQuyDinhHDCDGSNN && (
            <Item
              span={4}
              label={<span style={{ fontWeight: 'bold' }}>Ngành tính điểm của HĐGSNN</span>}
            >
              {record?.khaiBaoNCKH?.tenNganhDuocTinhDiem}
            </Item>
          )}
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>ISSN</span>}>
            {record?.khaiBaoNCKH?.issn}
          </Item>

          {record?.khaiBaoNCKH?.url && (
            <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Link bài báo/DOI</span>}>
              <a href={record?.khaiBaoNCKH?.url} target="_blank" rel="noreferrer">
                Link
              </a>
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
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC} />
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

export default ViewBaiBaoKhoaHoc;
