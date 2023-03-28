import TableBase from '@/components/Table';
import { EDinhKy } from '@/services/TaiChinh/constant';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucChiPage from '../MucChi';
import Form from './components/Form';

const KhoanChiPage = () => {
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
  } = useModel('khoanchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleEdit = (rec: KhoanChi.Record) => {
    setRecord(rec);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<KhoanChi.Record>[] = [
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
      title: 'Tên khoản chi',
      dataIndex: 'ten',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Nguồn chi',
      dataIndex: ['nguonChi', 'name'],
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
              <Tooltip title="Thêm mức chi">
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
                  onConfirm={() => deleteModel(rec._id, getModel)}
                  title="Bạn có chắc chắn muốn khoản chi này?"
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
        getData={getModel}
        loading={loading}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="khoanchi"
        title="Khoản chi"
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
        {record?._id ? <MucChiPage khoanChi={record._id} /> : null}
      </Modal>
    </>
  );
};

export default KhoanChiPage;
