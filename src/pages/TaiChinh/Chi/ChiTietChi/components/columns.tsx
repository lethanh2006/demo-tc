import SelectNguonChi from '@/pages/TaiChinh/Chi/TaiChinhNguonChi/components/SelectnguonChi';
import SelectKhoanChi from '@/pages/TaiChinh/Chi/KhoanChi/components/SelectKhoanChi';
import {Tag} from "antd";
import {EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan} from '@/services/TaiChinh/constant';
import {inputFormat} from "@/utils/utils";
import { type IColumn } from '@/components/Table/typing';
import type {ChiTietChi} from '@/services/TaiChinh/Chi/ChiTietChi/typings';

const columns: IColumn<ChiTietChi.Record>[] = [
  {
    title: 'Họ và tên',
    width: 120,
    filterType: 'string',
    dataIndex: ['khachHang.hoTen'],
    render: (val, rec) => rec.khachHang.hoTen,
  },
  {
    title: 'Nguồn chi',
    dataIndex: 'nguonChiId',
    align: 'center',
    width: 100,
    render: (val, rec) => rec.nguonChi?.name,
    filterType: 'customselect',
    filterCustomSelect: <SelectNguonChi hasCreate={false} multiple />,
  },
  {
    title: 'Khoản chi',
    dataIndex: 'khoanChiId',
    align: 'center',
    width: 150,
    render: (val, rec) => rec.khoanChi?.ten,
    filterType: 'customselect',
    filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple />,
  },

  {
    title: 'Trạng thái',
    dataIndex: 'trangThai',
    align: 'center',
    width: 150,
    render: (val: EMaTrangThaiThanhToan) => (
      <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>
    ),
    filterType: 'select',
    filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({ label: ETrangThaiThanhToan[item], value: item })),
  },
  {
    title: 'Số tiền phải chi',
    dataIndex: 'soTienPhaiChi',
    width: 100,
    render: (val) => `${inputFormat(val ?? 0)} VNĐ`,
  },
  {
    title: 'Số tiền đã chi',
    dataIndex: 'soTienDaChi',
    width: 100,
    render: (val) => `${inputFormat(val ?? 0)} VNĐ`,
  },
];

export default columns;

