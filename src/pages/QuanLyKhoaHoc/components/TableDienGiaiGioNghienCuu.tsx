import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormDienGiaiGioNghienCuu from './FormDienGiaiGioNghienCuu';

const TableDienGiaiGioNghienCuu = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditDienGiaiGioNghienCuu,
    setVisibleFormDienGiaiGioNghienCuu,
    setRecordDienGiaiGioNghienCuu,
    danhSachDienGiaiGioNghienCuu,
    setDanhSachDienGiaiGioNghienCuu,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.DienGiaiGioNghienCuu>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Số giờ',
      dataIndex: 'soGio',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giải thích',
      dataIndex: 'congThucTinh',
      align: 'center',
      width: 300,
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
                setEditDienGiaiGioNghienCuu(true);
                setVisibleFormDienGiaiGioNghienCuu(true);
                setRecordDienGiaiGioNghienCuu(record);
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
                const listMinhChungTemp = [...danhSachDienGiaiGioNghienCuu];
                listMinhChungTemp.splice(record.index - 1, 1);
                setDanhSachDienGiaiGioNghienCuu(listMinhChungTemp);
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
        Form={FormDienGiaiGioNghienCuu}
        hasCreateButton={props.mode === 'edit'}
        otherProps={{
          size: 'small',
          pagination: false,
        }}
        columns={columns}
        modelName="khaibaonckh"
        fieldName="DienGiaiGioNghienCuu"
      />
    </>
  );
};

export default TableDienGiaiGioNghienCuu;
