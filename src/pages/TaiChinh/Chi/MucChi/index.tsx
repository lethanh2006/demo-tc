import TableBase from '@/components/Table';
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import type { IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormItem from './components/Form';

const MucChiPage = (props: { khoanChi?: string }) => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatMucChiModel,
    tatKichHoatMucChiModel,
  } = useModel('mucchi');
  const { record: recordKhoanChi } = useModel('khoanchi');
  const { khoanChi } = props;

  const getData = () => getModel({ khoanChi });

  const handleKichHoat = (record: MucChi.Record) => kichHoatMucChiModel(record?._id, getData);

  const handleTatKichHoat = (record: MucChi.Record) => tatKichHoatMucChiModel(record?._id, getData);

  const handleEdit = (record: MucChi.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<MucChi.Record>[] = [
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
      title: 'Tên mức chi',
      dataIndex: 'ten',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Mức chi',
      dataIndex: 'donGia',
      align: 'center',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.donViTienTe,
    },
    {
      title: 'Khoản chi',
      dataIndex: ['khoanChi', 'ten'],
      align: 'center',
      width: 100,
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
      width: 80,
      fixed: 'right',
      render: (val, record) => (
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
              onConfirm={() => deleteModel(record._id, getData)}
              title="Bạn có chắc chắn muốn mức chi này?"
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

  return (
    <TableBase
      columns={columns}
      getData={getData}
      loading={false}
      hascreate
      dependencies={[page, limit, condition, khoanChi]}
      modelName="mucchi"
      title={`Mức chi ${khoanChi && recordKhoanChi ? 'cho khoản chi ' + recordKhoanChi.ten : ''}`}
      Form={FormItem}
      formType="Modal"
      widthDrawer={800}
      scroll={{ x: 700 }}
      formProps={{ khoanChi }}
    />
  );
};

export default MucChiPage;
