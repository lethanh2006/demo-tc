import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormSinhVienNCKH from './FormSinhVienNCKH';

const TableSinhVienNCKH = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditSinhVienNCKH,
    setVisibleFormSinhVienNCKH,
    setRecordSinhVienNCKH,
    danhSachSinhVienNCKH,
    setDanhSachSinhVienNCKH,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.ThanhVien>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: ['nguoiKhaiBao', 'hoVaTen'],
      width: 200,
      align: 'center',
    },
    {
      title: 'Mã SV',
      dataIndex: ['nguoiKhaiBao', 'maDinhDanh'],
      width: 200,
      align: 'center',
    },
    {
      title: 'Khoa/viện',
      dataIndex: ['khoaVien'],
      width: 200,
      align: 'center',
    },
    {
      title: 'Lớp - Khóa',
      dataIndex: ['lop'],
      width: 200,
      align: 'center',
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
                setEditSinhVienNCKH(true);
                setVisibleFormSinhVienNCKH(true);
                setRecordSinhVienNCKH(record);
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
                const listThanhVienTemp = [...danhSachSinhVienNCKH];
                listThanhVienTemp.splice(record.index - 1, 1);
                setDanhSachSinhVienNCKH(listThanhVienTemp);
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
    <Table
      hasCreateButton={props.mode === 'edit'}
      Form={FormSinhVienNCKH}
      otherProps={{
        pagination: false,
        size: 'small',
      }}
      modelName="khaibaonckh"
      fieldName="SinhVienNCKH"
      columns={columns}
    />
  );
};

export default TableSinhVienNCKH;
