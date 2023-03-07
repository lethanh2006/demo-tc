import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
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
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      search: 'search',
    },
    {
      title: 'Tên nguồn chi',
      dataIndex: 'name',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 60,
      render: (val, record) => (
        <Switch
          checkedChildren="Mở"
          unCheckedChildren="Đóng"
          checked={record?.kichHoat}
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
            <Button
              onClick={() => handleEdit(record)}
              type="primary"
              shape="circle"
              disabled={record?.kichHoat}
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={record?.kichHoat}
              onConfirm={() => deleteModel(record._id, getModel)}
              title="Bạn có chắc chắn muốn nguồn chi này?"
            >
              <Button danger shape="circle" disabled={record?.kichHoat}>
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
      getData={getModel}
      loading={false}
      hascreate
      dependencies={[page, limit, condition]}
      modelName="nguonchi"
      title="Nguồn chi"
      Form={formTable}
      formType="Modal"
      widthDrawer={600}
      scroll={{ x: 500 }}
    />
  );
};

export default TaiChinhNguonChi;
