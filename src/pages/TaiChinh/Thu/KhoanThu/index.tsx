import TableBase from '@/components/Table';
import { EDinhKy } from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucThuPage from '../MucThu';
import Form from './components/Form';
import SelectNguonThu from '../TaiChinhNguonThu/components/SelectnguonThu';

const KhoanThuPage = () => {
  const { setEdit, setVisibleForm, setRecord, getModel, record, page, limit, deleteModel } =
    useModel('khoanthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleEdit = (rec: KhoanThu.Record) => {
    setRecord(rec);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<KhoanThu.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên khoản thu',
      dataIndex: 'ten',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Nguồn thu',
      width: 150,
      render: (val, rec) => rec.nguonThu.name,
      // filterType: 'customselect',
      // filterCustomSelect: <SelectNguonThu hasCreate={false} multiple />,
    },
    {
      title: 'Định kỳ',
      dataIndex: 'dinhKy',
      width: 80,
      filterType: 'select',
      filterData: Object.values(EDinhKy),

      // dataFilter: Object.keys(EDinhKy)?.map((item) => ({
      //   key: item,
      //   value: EDinhKy[item],
      //   text: `Theo ${EDinhKy[item].toLowerCase()}`,
      // })),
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
                  type="link"
                >
                  <PlusCircleOutlined />
                </Button>
              </Tooltip>
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(rec)} type="link">
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => deleteModel(rec._id, getModel)}
                  title="Bạn có chắc chắn muốn khoản thu này?"
                >
                  <Button danger type="link">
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
