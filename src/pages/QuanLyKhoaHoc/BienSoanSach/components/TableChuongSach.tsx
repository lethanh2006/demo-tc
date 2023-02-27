import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormChuongSach from './FormChuongSach';

const TableChuongSach = (props: { mode: 'view' | 'edit' }) => {
  const {
    setEditChuongSach,
    setVisibleFormChuongSach,
    setRecordChuongSach,
    danhSachChuongSach,
    setDanhSachChuongSach,
    danhSachThanhVien,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.ChuongSach>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên chương',
      dataIndex: 'tenChuong',
      width: 300,
      align: 'center',
    },
    {
      title: 'Loại',
      dataIndex: 'loaiChuongSach',
      align: 'center',
      width: 100,
    },
    {
      title: 'Chương sách xuất bản QT',
      dataIndex: 'isXuatBanQuocTe',
      align: 'center',
      width: 100,
      render: (val) => <div>{val ? 'Có' : 'Không'}</div>,
    },
    {
      title: 'Danh sách tác giả',
      dataIndex: 'danhSachDongTacGia',
      align: 'center',
      width: 300,
      render: (val) => {
        return (
          <div>
            {val
              ?.map((item: any) => {
                const type = typeof item;
                return type === 'string'
                  ? danhSachThanhVien?.find((ele: any) => ele.nguoiKhaiBao._id === item)
                      ?.nguoiKhaiBao?.hoVaTen
                  : item.hoVaTen;
              })
              ?.join(', ')}
          </div>
        );
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              size="small"
              onClick={() => {
                setEditChuongSach(true);
                setVisibleFormChuongSach(true);
                setRecordChuongSach(record);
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
                const listChuongSachTemp = [...danhSachChuongSach];
                listChuongSachTemp.splice(record.index - 1, 1);
                setDanhSachChuongSach(listChuongSachTemp);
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
      Form={FormChuongSach}
      otherProps={{
        pagination: false,
        size: 'small',
      }}
      modelName="khaibaonckh"
      fieldName="ChuongSach"
      columns={columns}
    />
  );
};

export default TableChuongSach;
