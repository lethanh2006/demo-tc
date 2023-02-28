import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';

const TaiChinhNguonThu = () => {
  const [form, setForm] = useState<string>('edit');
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
  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const handleKichHoat = (record: NguonThu.Record) => {
    kichHoatNguonThuModel(record?._id, getData);
  };
  const handleTatKichHoat = (record: NguonThu.Record) => {
    tatKichHoatNguonThuModel(record?._id, getData);
  };

  const handleEdit = (record: NguonThu.Record) => {
    setForm('edit');
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };
  const columns: IColumn<NguonThu.Record>[] = [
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
      title: 'Tên nguồn thu',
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
      render: (record: NguonThu.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Chỉnh sửa">
                <Button
                  onClick={() => handleEdit(record)}
                  type="default"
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
                  onConfirm={() => deleteModel(record._id, getData)}
                  title="Bạn có chắc chắn muốn đợt này?"
                >
                  <Button type="primary" shape="circle" disabled={record?.kichHoat}>
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="primary" icon={<EditOutlined />} />
        </Popover>
      ),
    },
  ];

  const formTable = Form;
  return (
    <TableBase
      columns={columns}
      getData={getData}
      loading={false}
      hascreate
      dependencies={[page, limit, condition]}
      modelName="nguonthu"
      title="Nguồn thu"
      Form={formTable}
      formType="Modal"
      widthDrawer={form === 'statistic' ? 1200 : 800}
      scroll={{ x: 500 }}
    />
  );
};

export default TaiChinhNguonThu;
