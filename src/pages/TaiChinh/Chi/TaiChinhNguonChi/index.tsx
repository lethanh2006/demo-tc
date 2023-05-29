import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const TaiChinhNguonChi = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatNguonChiModel,
    tatKichHoatNguonChiModel,
  } = useModel('nguonchi');

  const handleKichHoat = (record: NguonChi.Record) => {
    kichHoatNguonChiModel(record?._id, getModel);
  };

  const handleTatKichHoat = (record: NguonChi.Record) => {
    tatKichHoatNguonChiModel(record?._id, getModel);
  };

  const handleEdit = (record: NguonChi.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<NguonChi.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên nguồn chi',
      dataIndex: 'name',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 60,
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
      width: 60,
      fixed: 'right',
      render: (record: NguonChi.Record) => (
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
              title="Bạn có chắc chắn muốn xóa nguồn chi này?"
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

  const formTable = Form;
  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit]}
      modelName="nguonchi"
      title="Nguồn chi"
      Form={formTable}
      widthDrawer={600}
    />
  );
};

export default TaiChinhNguonChi;
