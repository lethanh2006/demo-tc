import { ColorTrangThai, EKetQuaDuyet, ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import TableMinhChung from '../components/TableMinhChung';
import TableThanhVien from '../components/TableThanhVien';
import ViewNCKH from '../components/ViewNCKH';
const { Item } = Descriptions;

const ViewHuongDanNCS = (props: { getData?: any }) => {
  const { record } = useModel('khaibaonckh');
  return (
    <ViewNCKH getData={props.getData}>
      <div>
        <Descriptions column={{ xs: 2, sm: 2, md: 6, lg: 6, xl: 6, xxl: 6 }} layout="horizontal">
          <Item span={6} label={<span style={{ fontWeight: 'bold' }}>Họ tên học viên</span>}>
            {record?.khaiBaoNCKH?.hoTenHocVien}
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

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Đối tượng</span>}>
            {record?.khaiBaoNCKH?.doiTuong}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Giai đoạn</span>}>
            {record?.khaiBaoNCKH?.giaiDoan}
          </Item>
          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Trạng thái</span>}>
            {record?.khaiBaoNCKH?.trangThai}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Thời gian hướng dẫn</span>}>
            {moment(record?.khaiBaoNCKH?.thoiGianHuongDanBatDau).format('MM/YYYY')} đến{' '}
            {moment(record?.khaiBaoNCKH?.thoiGianHuongDanKetThuc).format('MM/YYYY')}
          </Item>

          <Item span={2} label={<span style={{ fontWeight: 'bold' }}>Cơ sở đào tạo</span>}>
            {record?.khaiBaoNCKH?.coSoDaoTao}
          </Item>
        </Descriptions>

        <Descriptions>
          <Item
            span={6}
            label={<span style={{ fontWeight: 'bold' }}>Danh sách người hướng dẫn</span>}
          >
            {' '}
          </Item>
        </Descriptions>
        <TableThanhVien mode="view" type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS} />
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

export default ViewHuongDanNCS;
