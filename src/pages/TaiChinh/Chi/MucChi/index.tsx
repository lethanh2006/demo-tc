import TableBase from '@/components/Table';
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormItem from './components/Form';
import SelectKhoanChi from '../KhoanChi/components/SelectKhoanChi';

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
    console.log(record);
    // setEdit(true);
  };

  const columns: IColumn<MucChi.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên mức chi',
      dataIndex: 'ten',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Mức chi',
      dataIndex: 'donGia',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.donViTienTe,
    },

    {
      title: 'Khoản chi',
      dataIndex: 'khoanChiId',
      width: 150,
      render: (val, rec) => rec.khoanChi?.ten,
      filterType: 'customselect',
      filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple />,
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
      width: 80,
      fixed: 'right',
      render: (val, record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="link" disabled={record?.kichHoat}>
              <EditOutlined />
            </Button>
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={record?.kichHoat}
              onConfirm={() => deleteModel(record._id, getData)}
              title="Bạn có chắc chắn muốn xóa mức chi này?"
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
      getData={getData}
      dependencies={[page, limit, condition, khoanChi]}
      modelName="mucchi"
      title={`Mức chi ${khoanChi && recordKhoanChi ? 'cho khoản chi ' + recordKhoanChi.ten : ''}`}
      Form={FormItem}
      widthDrawer={800}
      formProps={{ khoanChi }}
    />
  );
};

export default MucChiPage;
