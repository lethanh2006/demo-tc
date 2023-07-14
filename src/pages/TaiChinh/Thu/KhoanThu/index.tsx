import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { EDinhKy } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucThuPage from '../MucThu';
import SelectNguonThu from '../TaiChinhNguonThu/components/SelectnguonThu';
import Form from './components/Form';

const KhoanThuPage = () => {
  const { setRecord, getModel, record, page, limit, deleteModel, handleEdit } =
    useModel('khoanthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const columns: IColumn<KhoanThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'code',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên khoản thu',
      dataIndex: 'name',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Nguồn thu',
      dataIndex: 'nguonThu',
      width: 150,
      render: (val, rec) => rec.nguonThuChiTiet.name,
      filterType: 'customselect',
      filterCustomSelect: <SelectNguonThu hasCreate={false} multiple />,
    },
    {
      title: 'Định kỳ',
      dataIndex: 'dinhKy',
      width: 80,
      filterType: 'select',
      filterData: Object.values(EDinhKy),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 60,
      fixed: 'right',
      render: (val, rec) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Thêm mức thu">
                <Button
                  onClick={() => {
                    setRecord(rec);
                    setVisibleModal(true);
                  }}
                  shape="circle"
                >
                  <PlusCircleOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(rec)} type="primary" shape="circle">
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => deleteModel(rec._id, getModel)}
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
          <Button type="link" icon={<MenuOutlined />} />
        </Popover>
      ),
    },
  ];

  return (
    <>
      <TableBase
        columns={columns}
        dependencies={[page, limit]}
        modelName="khoanthu"
        title="Khoản thu"
        Form={Form}
        widthDrawer={600}
      />

      <Modal
        visible={visibleModal}
        onCancel={() => setVisibleModal(false)}
        footer={null}
        bodyStyle={{ padding: 0 }}
        width={1000}
      >
        {record?._id ? <MucThuPage khoanThu={record._id} /> : null}
      </Modal>
    </>
  );
};

export default KhoanThuPage;
