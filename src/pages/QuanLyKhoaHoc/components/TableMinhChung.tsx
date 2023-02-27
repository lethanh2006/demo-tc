import Table from '@/components/Table/TableLocalData';
import UrlTag from '@/components/UrlTag';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormMinhChung from './FormMinhChungSanPham';

const TableMinhChung = (props: { mode: 'view' | 'edit'; footer?: string }) => {
  const {
    setEditMinhChung,
    setVisibleFormMinhChung,
    setRecordMinhChung,
    danhSachMinhChung,
    setDanhSachMinhChung,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.MinhChung>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
    },
    {
      title: 'Tên minh chứng',
      dataIndex: 'tenMinhChung',
      width: 150,
      align: 'center',
    },
    {
      title: 'File đính kèm',
      dataIndex: 'url',
      width: 100,
      align: 'center',
      render: (val: string[] | string) => <UrlTag url={val} />,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 80,
      fixed: 'right',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              size="small"
              onClick={() => {
                setEditMinhChung(true);
                setVisibleFormMinhChung(true);
                setRecordMinhChung(record);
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
                const listMinhChungTemp = [...danhSachMinhChung];
                listMinhChungTemp.splice(record.index - 1, 1);
                setDanhSachMinhChung(listMinhChungTemp);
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
        Form={() => FormMinhChung(props.footer)}
        modelName="khaibaonckh"
        fieldName="MinhChung"
        otherProps={{
          pagination: false,
          size: 'small',
          scroll: { x: 500 },
          footer: props.footer ? () => <small>{props.footer}</small> : undefined,
        }}
        columns={columns}
      />
    </>
  );
};

export default TableMinhChung;
