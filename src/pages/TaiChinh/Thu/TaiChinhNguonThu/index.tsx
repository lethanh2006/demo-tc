import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const TaiChinhNguonThu = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatNguonThuModel,
    tatKichHoatNguonThuModel,
  } = useModel('nguonthu');

  const handleKichHoat = (record: NguonThu.Record) => {
    kichHoatNguonThuModel(record?._id, getModel);
  };

  const handleTatKichHoat = (record: NguonThu.Record) => {
    tatKichHoatNguonThuModel(record?._id, getModel);
  };

  const handleEdit = (record: NguonThu.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<NguonThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên nguồn thu',
      dataIndex: 'name',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 80,
      render: (val, record) => (
        <Switch
          checked={record?.kichHoat}
          size="small"
          onChange={
            !record?.kichHoat
              ? () => {
                  handleKichHoat(record);
                }
              : () => {
                  handleTatKichHoat(record);
                }
          }
        />
      ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 90,
      fixed: 'right',
      render: (record: NguonThu.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="link" disabled={record?.kichHoat}>
              <EditOutlined />
            </Button>
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={record?.kichHoat}
              onConfirm={() => deleteModel(record._id, getModel)}
              title="Bạn có chắc chắn muốn xóa nguồn thu này?"
              placement="topLeft"
            >
              <Button danger type="link" disabled={record?.kichHoat}>
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit]}
      modelName="nguonthu"
      title="Nguồn thu"
      Form={Form}
    />
  );
};

export default TaiChinhNguonThu;
