import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc } from '@/utils/constants';
import { Descriptions } from 'antd';
import ThongTinDeTaiCD from './ThongTinDeTaiCD';
import TitleBieuMauHop from './TitleBieuMau';

const { Item } = Descriptions;

const ThongTinChung = (props: {
  record?: DeTaiKHCN.Record;
  fieldNameObj: 'dangKyKhcn';
  fieldNameTrangThai:
    | 'trangThaiDangKy'
    | 'trangThaiXetDuyet'
    | 'trangThaiDeCuong'
    | 'trangThaiNghiemThu';
  fieldNameKhoa: 'lock' | 'lockXetDuyet' | 'lockDeCuong' | 'lockNghiemThu';
}) => {
  const { record, fieldNameObj, fieldNameKhoa } = props;

  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <>
      <TitleBieuMauHop title="Phiếu đăng ký đề tài KHCN cấp học viện" />

      <Descriptions layout="horizontal" bordered={false}>
        {record && (
          <Item span={2} label={<span style={labelStyle}>Trạng thái tiếp nhận</span>}>
            <b
              style={{
                color: MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc[record?.trangThaiDangKy],
              }}
            >
              {record?.trangThaiDangKy}
            </b>
          </Item>
        )}
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp đăng ký</span>}>
          <b style={{ color: record?.[fieldNameKhoa] ? '#28a745' : '#dc3545' }}>
            {record?.[fieldNameKhoa] ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={2} label={<span style={labelStyle}>Ghi chú tiếp nhận</span>}>
          {record?.[fieldNameObj]?.comment}
        </Item>

        <Item span={1} label={<span style={labelStyle}>Loại đề tài</span>}>
          {record?.[fieldNameObj].loaiDeTai}
        </Item>
      </Descriptions>

      {record && <ThongTinDeTaiCD record={record} />}
    </>
  );
};

export default ThongTinChung;
