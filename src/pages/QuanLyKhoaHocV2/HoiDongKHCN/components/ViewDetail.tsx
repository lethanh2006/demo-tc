import type { HoiDong } from '@/services/QuanLyKhoaHocV2/HoiDong/typings';
import type { ELoaiHoiDongKHCN } from '@/utils/constants';
import { Descriptions } from 'antd';
import moment from 'moment';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import TableDeTai from './CapNhatKetQuaHop/TableDeTai';

const { Item } = Descriptions;

const ViewDeTailHoiDong = (props: {
  record: HoiDong.Record;
  loaiHoiDong: ELoaiHoiDongKHCN | 'Me';
  hideOnCelTableDeTai?: boolean;
}) => {
  const { record } = props;
  return (
    <>
      <Descriptions>
        <Item span={3} label="Tên hội đồng">
          {record.ten}
        </Item>
        <Item span={2} label="Đợt đăng ký/kế hoạch đề tài">
          {record?.dotDangKy?.ten}
        </Item>

        <Item span={1} label="Thời gian bắt đầu">
          {moment(record.thoiGianBatDau).format('HH:mm DD/MM/YYYY')}
        </Item>
        <Item span={3} label="Danh sách thành viên hội đồng">
          {' '}
        </Item>
      </Descriptions>
      <TableCongTacVien modelName="hoidongkhcn" mode="view" fieldName="ThanhVienHoiDong" />
      <br />
      <Descriptions>
        <Item span={3} label="Danh sách thành viên tham dự">
          {''}
        </Item>
      </Descriptions>
      <TableCongTacVien modelName="hoidongkhcn" mode="view" fieldName="ThanhVienThamDu" />
      <br />
      <Descriptions>
        <Item span={3} label="Danh sách đề tài">
          {''}
        </Item>
      </Descriptions>
      <TableDeTai
        hideOnCell={props?.hideOnCelTableDeTai ?? false}
        // idDot={record.dotDangKyId}
        mode={props.loaiHoiDong === 'Me' ? 'nhanxet' : 'view'}
        fieldName="DeTai"
        modelName="hoidongkhcn"
      />
      <br />
      <Descriptions>
        <Item span={3} label="Quyết định thành lập hội đồng">
          {<a href={record.quyetDinhThanhLapHoiDong}>quyet_dinh_thanh_lap_hoi_dong</a>}
        </Item>
      </Descriptions>
    </>
  );
};

export default ViewDeTailHoiDong;
