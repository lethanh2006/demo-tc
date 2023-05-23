import TableBase from '@/components/Table';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { type IColumn } from '@/components/Table/typing';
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
import { useModel } from 'umi';
import FormItem from './components/Form';
import { useEffect, useState } from 'react';
import ModalImportMucThu from './components/ModalImportMucThu';
import fileDownload from 'js-file-download';
import { getTemplateImportMucThu } from '@/services/TaiChinh/Thu/MucThu/mucthu';
import SelectKhoanThu from '../KhoanThu/components/SelectKhoanThu';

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
    setRecord({ ...record, _id: '-' + record._id, ten: '', ma: '' });
    setEdit(false);
    setVisibleForm(true);
  };

  const columns: IColumn<MucThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên mức thu',
      dataIndex: 'ten',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Mức thu',
      dataIndex: 'donGia',
      width: 80,
      render: (val, rec) => inputFormat(val) + ' ' + rec.donViTienTe,
    },
    {
      title: 'Khoản thu',
      dataIndex: 'khoanThuId',
      width: 100,
      render: (val, rec) => rec.khoanThu.ten,
      filterType: 'customselect',
      filterCustomSelect: <SelectKhoanThu hasCreate={false} multiple />,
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
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Sao chép">
                <Button icon={<CopyOutlined />} onClick={() => handleCopy(record)} type="link" />
              </Tooltip>
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(record)} type="link" disabled={record?.kichHoat}>
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.kichHoat}
                  onConfirm={() => deleteModel(record._id, getData)}
                  title="Bạn có chắc chắn muốn xóa mức thu này?"
                  placement="topLeft"
                >
                  <Button danger type="link" disabled={record?.kichHoat}>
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
      title={`Mức thu ${khoanThu && recordKhoanThu ? 'cho khoản thu ' + recordKhoanThu.ten : ''}`}
      Form={FormItem}
      widthDrawer={800}
      formProps={{ khoanThu }}
    >
      <Space style={{ marginBottom: 12 }}>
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
      </Space>

      <ModalImportMucThu visible={visibleImport} setVisible={setVisibleImport} />
    </TableBase>
  );
};

export default MucThuPage;
