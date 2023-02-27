import Table from '@/components/Table/TableLocalData';
import UrlTag from '@/components/UrlTag';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormGiaiThuong from './FormGiaiThuong';

const TableGiaiThuong = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditGiaiThuong,
    setVisibleFormGiaiThuong,
    setRecordGiaiThuong,
    danhSachGiaiThuong,
    setDanhSachGiaiThuong,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.GiaiThuong>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên',
      dataIndex: 'tenGiaiThuong',
      width: 200,
      align: 'center',
    },
    {
      title: 'Cấp',
      dataIndex: 'capGiaiThuong',
      width: 100,
      align: 'center',
    },
    {
      title: 'Loại',
      dataIndex: 'loaiGiaiThuong',
      width: 100,
      align: 'center',
    },
    {
      title: 'Minh chứng',
      dataIndex: 'url',
      width: 200,
      align: 'center',
      render: (val) => <UrlTag url={val} />,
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
                setEditGiaiThuong(true);
                setVisibleFormGiaiThuong(true);
                setRecordGiaiThuong(record);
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
                const listGiaiThuongTemp = [...danhSachGiaiThuong];
                listGiaiThuongTemp.splice(record.index - 1, 1);
                setDanhSachGiaiThuong(listGiaiThuongTemp);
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
      Form={FormGiaiThuong}
      otherProps={{
        pagination: false,
        size: 'small',
      }}
      modelName="khaibaonckh"
      fieldName="GiaiThuong"
      columns={columns}
    />
  );
};

export default TableGiaiThuong;
