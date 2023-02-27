import {
  ColorTrangThai,
  EKetQuaDuyet,
  ELoaiCongTrinhKhoaHoc,
  ELoaiTacPhamThanhTich,
} from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableMinhChung from '../components/TableMinhChung';
import TableThanhVien from '../components/TableThanhVien';
import ViewNCKH from '../components/ViewNCKH';
const { Item } = Descriptions;

const ViewTacPhamThanhTich = (props: { getData: any }) => {
  const { record } = useModel('khaibaonckh');
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          {record?.khaiBaoNCKH?.loai === ELoaiTacPhamThanhTich.TAC_PHAM && (
            <>
              <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên tác phẩm</span>}>
                {record?.khaiBaoNCKH?.tenSanPhamNCKH}
              </Item>
              <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Tên giải thưởng</span>}>
                {record?.khaiBaoNCKH?.tenGiaiThuongTPTT}
              </Item>
            </>
          )}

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

          {record?.khaiBaoNCKH?.loai === ELoaiTacPhamThanhTich.THANH_TICH && (
            <>
              <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Loại thành tích</span>}>
                {record?.khaiBaoNCKH?.loaiThanhTich}
              </Item>
              <Item
                span={4}
                label={<span style={{ fontWeight: 'bold' }}>Tên giải đấu/cuộc thi</span>}
              >
                {record?.khaiBaoNCKH?.tenGiaiDau}
              </Item>
              <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Nội dung</span>}>
                {record?.khaiBaoNCKH?.noiDungThanhTich}
              </Item>
              <Item
                span={6}
                label={<span style={{ fontWeight: 'bold' }}>Thời gian huấn luyện/hướng dẫn</span>}
              >
                {moment(record?.khaiBaoNCKH?.thoiGianHuanLuyenTuNgay).format('DD/MM/YYYY')} -{' '}
                {moment(record?.khaiBaoNCKH?.thoiGianHuanLuyenDenNgay).format('DD/MM/YYYY')}
              </Item>
            </>
          )}

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Cấp giải thưởng</span>}>
            {record?.khaiBaoNCKH?.capGiaiThuongTPTT}
          </Item>
          <Item
            span={2}
            label={<span style={{ fontWeight: 'bold' }}>Cơ quan tổ chức công nhận</span>}
          >
            {record?.khaiBaoNCKH?.coQuanToChucCongNhan}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Giải thưởng đạt được</span>}>
            {record?.khaiBaoNCKH?.datGiai}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Năm nhận</span>}>
            {record?.khaiBaoNCKH?.namNhan}
          </Item>
        </Descriptions>
        <Descriptions>
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Danh sách tác giả</span>}>
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH} />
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

export default ViewTacPhamThanhTich;
