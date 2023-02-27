import Table from '@/components/Table/TableLocalData';
import UrlTag from '@/components/UrlTag';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormSanPham from './FormSanPham';

const TableSanPham = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditSanPham,
    setVisibleFormSanPham,
    setRecordSanPham,
    danhSachSanPham,
    setDanhSachSanPham,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.SanPhamDatDuoc>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Loại sản phẩm',
      dataIndex: 'loaiSanPhamDatDuoc',
      width: 200,
      align: 'center',
    },
    {
      title: 'Số lượng',
      dataIndex: 'soLuong',
      width: 100,
      align: 'center',
    },
    {
      title: 'Tình trạng công bố',
      dataIndex: 'tinhTrangCongBo',
      width: 100,
      align: 'center',
    },
    {
      title: 'File đính kèm',
      dataIndex: 'minhChungUrl',
      width: 200,
      align: 'center',
      render: (val: string[]) => <UrlTag url={val} />,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              size="small"
              onClick={() => {
                setEditSanPham(true);
                setVisibleFormSanPham(true);
                setRecordSanPham(record);
              }}
              shape="circle"
              icon={<EditOutlined />}
              type="primary"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                const listSanPhamTemp = [...danhSachSanPham];
                listSanPhamTemp.splice(record.index - 1, 1);
                setDanhSachSanPham(listSanPhamTemp);
              }}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button size="small" shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        hasCreateButton={props.mode === 'edit'}
        Form={FormSanPham}
        otherProps={{
          pagination: false,
          size: 'small',
        }}
        modelName="khaibaonckh"
        fieldName="SanPham"
        columns={columns}
      />
    </>
  );
};

export default TableSanPham;
