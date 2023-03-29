import TableBase from '@/components/Table';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import type { IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';
import {
  CopyOutlined,
  DeleteOutlined,
  EditOutlined,
  ImportOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { Button, Divider, Dropdown, Menu, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormItem from './components/Form';
import { useEffect, useState } from 'react';
import ModalImportMucThu from './components/ModalImportMucThu';

const MucThuPage = (props: { khoanThu?: string }) => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatMucThuModel,
    tatKichHoatMucThuModel,
  } = useModel('mucthu');
  const { record: recordKhoanThu, getAllModel: getModelKhoanThu } = useModel('khoanthu');
  const { khoanThu } = props;
  const [visibleImport, setVisibleImport] = useState(false);

  useEffect(() => {
    getModelKhoanThu();
  }, []);

  const getData = () => getModel({ khoanThu });

  const handleKichHoat = (record: MucThu.Record) => kichHoatMucThuModel(record?._id, getData);

  const handleTatKichHoat = (record: MucThu.Record) => tatKichHoatMucThuModel(record?._id, getData);

  const handleEdit = (record: MucThu.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const handleCopy = (record: MucThu.Record) => {
    setRecord({ ...record, ten: '', ma: '' });
    setEdit(false);
    setVisibleForm(true);
  };

  const columns: IColumn<MucThu.Record>[] = [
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
      title: 'Tên mức thu',
      dataIndex: 'ten',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Mức thu',
      dataIndex: 'donGia',
      align: 'center',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.donViTienTe,
    },
    {
      title: 'Khoản thu',
      dataIndex: ['khoanThu', 'ten'],
      align: 'center',
      width: 100,
      hide: !!khoanThu,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 60,
      render: (val, record) => (
        <Switch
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
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Sao chép">
                <Button icon={<CopyOutlined />} shape="circle" onClick={() => handleCopy(record)} />
              </Tooltip>
              <Divider type="vertical" />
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
                  title="Bạn có chắc chắn muốn xóa mức thu này?"
                  placement="topLeft"
                >
                  <Button danger shape="circle" disabled={record?.kichHoat}>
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

  return (
    <TableBase
      columns={columns}
      getData={getData}
      hascreate
      dependencies={[page, limit, condition, khoanThu]}
      modelName="mucthu"
      title={`Mức thu ${khoanThu && recordKhoanThu ? 'cho khoản thu ' + recordKhoanThu.ten : ''}`}
      Form={FormItem}
      formType="Modal"
      widthDrawer={800}
      formProps={{ khoanThu }}
    >
      <div style={{ display: 'inline-flex', gap: 8 }}>
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item
                key="1"
                onClick={
                  () => {}
                  // getTemplateImport().then((response) => {
                  //   fileDownload(response.data, 'Biểu mẫu import Chi tiết thu.xlsx');
                  // })
                }
              >
                Tải biểu mẫu
              </Menu.Item>
              <Menu.Item key="2" onClick={() => setVisibleImport(true)}>
                Nhập dữ liệu
              </Menu.Item>
            </Menu>
          }
        >
          <Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
        </Dropdown>
      </div>

      <ModalImportMucThu visible={visibleImport} setVisible={setVisibleImport} />
    </TableBase>
  );
};

export default MucThuPage;
