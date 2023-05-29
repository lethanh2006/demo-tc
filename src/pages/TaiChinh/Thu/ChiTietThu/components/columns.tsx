import { Tag } from 'antd';

import {
  EMaTrangThaiThanhToan,
  EMauTrangThaiThanhToanTable,
  ETrangThaiThanhToan,
} from '@/services/TaiChinh/constant';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';

const columns: IColumn<ChiTietThu.Record>[] = [
  {
    title: 'Mã thanh toán',
    dataIndex: 'ma',
    align: 'center',
    filterType: 'string',
    width: 100,
  },
  {
    title: 'Họ và tên',
    width: 150,
    render: (val, rec) => rec.khachHang.hoTen,
  },
  {
    title: 'Đợt thu',
    width: 150,
    render: (val, rec) => rec.dotThu?.tenDot,
  },
  {
    title: 'Khoản thu',
    width: 150,
    render: (val, rec) => rec.khoanThu?.ten,
  },
  {
    title: 'Trạng thái',
    dataIndex: 'trangThai',
    align: 'center',
    width: 140,
    render: (val: EMaTrangThaiThanhToan) => (
      <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>
    ),
    filterType: 'select',
    filterData: Object.values(EMaTrangThaiThanhToan),
  },
  {
    title: 'Số tiền phải thu',
    dataIndex: 'soTienPhaiTra',
    filterType: 'number',
    sortable: true,
    width: 120,
    render: (val) => inputFormat(val ?? 0),
  },
  {
    title: 'Số tiền đã thu',
    dataIndex: 'soTienDaTra',
    filterType: 'number',
    sortable: true,
    width: 120,
    render: (val) => inputFormat(val ?? 0),
  },
];

export default columns;
