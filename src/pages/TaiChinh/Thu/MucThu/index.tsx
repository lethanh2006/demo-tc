import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { getTemplateImportMucThu } from '@/services/TaiChinh/Thu/MucThu/mucthu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat } from '@/utils/utils';
import {
  CopyOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  ImportOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { Button, Divider, Dropdown, Menu, Popconfirm, Popover, Space, Switch, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../KhoanThu/components/SelectKhoanThu';
import FormItem from './components/Form';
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
    handleEdit,
  } = useModel('mucthu');
  const { record: recordKhoanThu } = useModel('khoanthu');
  const { khoanThu } = props;
  const [visibleImport, setVisibleImport] = useState(false);

  const getData = () => getModel({ productId: khoanThu });

  const handleKichHoat = (record: MucThu.Record) => kichHoatMucThuModel(record?._id, getData);

  const handleTatKichHoat = (record: MucThu.Record) => tatKichHoatMucThuModel(record?._id, getData);

  const handleCopy = (record: MucThu.Record) => {
    setRecord({ ...record, _id: '-' + record._id, name: '', code: '' });
    setEdit(false);
    setVisibleForm(true);
  };

  const columns: IColumn<MucThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'code',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên mức thu',
      dataIndex: 'name',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Mức thu',
      dataIndex: 'unitAmount',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.currency,
    },
    {
      title: 'Khoản thu',
      dataIndex: 'productId',
      width: 100,
      render: (val, rec) => rec.product.name,
      filterType: 'customselect',
      filterCustomSelect: <SelectKhoanThu hasCreate={false} multiple />,
      hide: !!khoanThu,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'active',
      align: 'center',
      width: 60,
      render: (val, record) => (
        <Switch
          checked={record?.active}
          size="small"
          onChange={() => (!record?.active ? handleKichHoat(record) : handleTatKichHoat(record))}
        />
      ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 60,
      fixed: 'right',
      render: (val, record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Sao chép">
                <Button icon={<CopyOutlined />} onClick={() => handleCopy(record)} shape="circle" />
              </Tooltip>

              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button
                  onClick={() => handleEdit(record)}
                  type="primary"
                  shape="circle"
                  disabled={record?.active}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.active}
                  onConfirm={() => deleteModel(record._id, getData)}
                  title="Bạn có chắc chắn muốn xóa mức thu này?"
                  placement="topLeft"
                >
                  <Button danger shape="circle" disabled={record?.active}>
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="link" icon={<MenuOutlined />} />
        </Popover>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit, condition, khoanThu]}
      modelName="mucthu"
      title={`Mức thu ${khoanThu && recordKhoanThu ? 'cho khoản thu ' + recordKhoanThu.name : ''}`}
      Form={FormItem}
      widthDrawer={800}
      formProps={{ khoanThu }}
      otherButtons={[
        <Space key="1">
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item
                  key="1"
                  onClick={() =>
                    getTemplateImportMucThu().then((response) => {
                      fileDownload(response.data, 'Biểu mẫu import Mức thu.xlsx');
                    })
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
          <Button icon={<ExportOutlined />}>Xuất dữ liệu</Button>
        </Space>,
      ]}
    >
      <ModalImportMucThu visible={visibleImport} setVisible={setVisibleImport} />
    </TableBase>
  );
};

export default MucThuPage;
