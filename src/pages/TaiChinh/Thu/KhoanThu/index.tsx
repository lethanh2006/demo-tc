import TableBase from '@/components/Table';
import { EDinhKy } from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const KhoanThuPage = () => {
  const { setEdit, setVisibleForm, setRecord, getModel, page, limit, condition, deleteModel } =
    useModel('khoanthu');

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const handleEdit = (record: KhoanThu.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<KhoanThu.Record>[] = [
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
      title: 'Tên khoản thu',
      dataIndex: 'ten',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Nguồn thu',
      dataIndex: ['nguonThu', 'name'],
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Định kỳ',
      dataIndex: 'dinhKy',
      align: 'center',
      width: 80,
      search: 'filterString',
      dataFilter: Object.keys(EDinhKy)?.map((item) => ({
        key: item,
        value: EDinhKy[item],
        text: `Theo ${EDinhKy[item].toLowerCase()}`,
      })),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 60,
      fixed: 'right',
      render: (record: KhoanThu.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Thêm mức thu">
                <Button onClick={() => {}} type="primary" shape="circle">
                  <PlusCircleOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(record)} type="default" shape="circle">
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => deleteModel(record._id, getData)}
                  title="Bạn có chắc chắn muốn khoản thu này?"
                >
                  <Button danger shape="circle">
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="primary" icon={<MenuOutlined />} />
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
      modelName="khoanthu"
      title="Khoản thu"
      Form={formTable}
      formType="Modal"
      widthDrawer={600}
      scroll={{ x: 500 }}
    />
  );
};

export default KhoanThuPage;
