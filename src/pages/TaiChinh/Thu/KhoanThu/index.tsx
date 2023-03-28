import TableBase from '@/components/Table';
import { EDinhKy } from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucThuPage from '../MucThu';
import Form from './components/Form';

const KhoanThuPage = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    record,
    page,
    limit,
    condition,
    deleteModel,
    loading,
  } = useModel('khoanthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const handleEdit = (rec: KhoanThu.Record) => {
    setRecord(rec);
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
                  type="primary"
                  shape="circle"
                >
                  <PlusCircleOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(rec)} type="default" shape="circle">
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => deleteModel(rec._id, getData)}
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

  return (
    <>
      <TableBase
        columns={columns}
        getData={getData}
        loading={loading}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="khoanthu"
        title="Khoản thu"
        Form={Form}
        formType="Modal"
        widthDrawer={600}
        scroll={{ x: 500 }}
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
