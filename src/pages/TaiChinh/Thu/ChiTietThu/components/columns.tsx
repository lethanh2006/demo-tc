import { Tag } from 'antd';

import {
  EMaTrangThaiThanhToan,
  EMauTrangThaiThanhToanTable,
  ETrangThaiThanhToan,
} from '@/services/TaiChinh/constant';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { type IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';

const columns: IColumn<ChiTietThu.Record>[] = [
  {
    title: 'Mã thanh toán',
    dataIndex: 'ma',
    align: 'center',
    width: 100,
  },
  {
    title: 'Họ và tên',
    dataIndex: ['khachHang', 'hoTen'],
    align: 'center',
    width: 150,
    search: 'search',
  },
  {
    title: 'Đợt thu',
    dataIndex: ['dotThu', 'tenDot'],
    align: 'center',
    width: 150,
    search: 'search',
  },
  {
    title: 'Khoản thu',
    dataIndex: ['nguonThu', 'name'],
    align: 'center',
    width: 150,
    search: 'search',
  },
  {
    title: 'Trạng thái',
    dataIndex: 'trangThai',
    align: 'center',
    width: 140,
    notRegex: true,
    render: (val: EMaTrangThaiThanhToan) => (
      <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>
    ),
    search: 'filterString',
    dataFilter: Object.values(EMaTrangThaiThanhToan).map((ma) => ({
      key: ma,
      value: ma,
      text: ETrangThaiThanhToan?.[ma],
    })),
  },
  {
    title: 'Số tiền phải thu',
    dataIndex: 'soTienPhaiTra',
    align: 'center',
    width: 120,
    render: (val) => inputFormat(val ?? 0),
  },
  {
    title: 'Số tiền đã thu',
    dataIndex: 'soTienDaTra',
    align: 'center',
    width: 120,
    render: (val) => inputFormat(val ?? 0),
  },
];

export default columns;
