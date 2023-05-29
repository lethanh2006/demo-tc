import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import { EDinhKy } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Popover, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucChiPage from '../MucChi';
import SelectNguonChi from '../TaiChinhNguonChi/components/SelectnguonChi';
import Form from './components/Form';

const KhoanChiPage = () => {
  const { setEdit, setVisibleForm, setRecord, getModel, record, page, limit, deleteModel } =
    useModel('khoanchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleEdit = (rec: KhoanChi.Record) => {
    setRecord(rec);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<KhoanChi.Record>[] = [
    {
      title: 'Mã',
      dataIndex: 'ma',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên khoản chi',
      dataIndex: 'ten',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Nguồn chi',
      dataIndex: 'nguonChiId',
      width: 150,
      render: (val, rec) => rec.nguonChi?.name,
      filterType: 'customselect',
      filterCustomSelect: <SelectNguonChi hasCreate={false} multiple />,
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
              <Tooltip title="Thêm mức chi">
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
                  title="Bạn có chắc chắn muốn khoản chi này?"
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
        modelName="khoanchi"
        title="Khoản chi"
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
        {record?._id ? <MucChiPage khoanChi={record._id} /> : null}
      </Modal>
    </>
  );
};

export default KhoanChiPage;
