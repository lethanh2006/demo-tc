import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { Setting } from '@/utils/constants';
import { currencyFormat } from '@/utils/utils';
import { Descriptions, Tag } from 'antd';
import moment from 'moment';

const { Item } = Descriptions;

const ThongTinThoiGianVaKinhPhi = (props: { index: number; record: DeTaiKHCN.Record }) => {
  const labelStyle = {
    fontWeight: 'bold',
  };

  const { record } = props;

  let index = props.index;

  return (
    <Descriptions>
      {record?.dangKyKhcn?.thoiGianThucHienBatDau ? (
        <Item span={2} label={<span style={labelStyle}>{index++}. Thời gian thực hiện</span>}>
          {moment(record?.dangKyKhcn.thoiGianThucHienBatDau).format('MM/YYYY')} -{' '}
          {moment(record?.dangKyKhcn.thoiGianThucHienKetThuc).format('MM/YYYY')}
        </Item>
      ) : (
        <Item span={2} label={<span style={labelStyle}>{index++}. Thời gian thực hiện</span>}>
          {''}
        </Item>
      )}
      <Item span={1} label={<span style={labelStyle}>{index++}. Kinh phí</span>}>
        {currencyFormat(record?.dangKyKhcn?.kinhPhi?.kinhPhi ?? 0)}{' '}
        {record?.dangKyKhcn.kinhPhi.menhGia}
      </Item>
      <Item span={2} label={<span style={labelStyle}>{index++}. File đính kèm</span>}>
        {record?.dangKyKhcn?.attachmentUrl ? (
          <Tag color={Setting.primaryColor}>
            <a target="_blank" href={record?.dangKyKhcn.attachmentUrl} rel="noreferrer">
              Xem tập tin
            </a>
          </Tag>
        ) : (
          ''
        )}
      </Item>
      <Item span={1} label={<span style={labelStyle}>{index++}. File nội dung đề xuất</span>}>
        {record?.dangKyKhcn?.urlDeXuat ? (
          <Tag color={Setting.primaryColor}>
            <a target="_blank" href={record?.dangKyKhcn?.urlDeXuat} rel="noreferrer">
              Xem tập tin
            </a>
          </Tag>
        ) : (
          ''
        )}
      </Item>
      <Item span={3} label={<span style={labelStyle}>{index++}. Ghi chú</span>}>
        {record?.dangKyKhcn.ghiChu}
      </Item>
    </Descriptions>
  );
};

export default ThongTinThoiGianVaKinhPhi;
