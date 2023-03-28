import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const QuyTaiChinhPage = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    loading,
  } = useModel('quytaichinh');

  const handleEdit = (record: QuyTaiChinh.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<QuyTaiChinh.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Mã khoản trích lập quỹ',
      dataIndex: 'maKhoanTrichLapQuy',
      align: 'center',
      width: 120,
      search: 'search',
    },
    {
      title: 'Tên khoản trích lập quỹ',
      dataIndex: 'tenKhoanTrichQuy',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Năm tài chính',
      dataIndex: 'namTaiChinh',
      align: 'center',
      width: 80,
    },
    {
      title: 'Số tiền',
      dataIndex: 'soTienQuy',
      align: 'center',
      width: 80,
      render: (val) => inputFormat(val),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 80,
      fixed: 'right',
      render: (record: QuyTaiChinh.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="primary" shape="circle">
              <EditOutlined />
            </Button>
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => deleteModel(record._id, getModel)}
              title="Bạn có chắc chắn muốn xóa quỹ này?"
              placement="topLeft"
            >
              <Button danger shape="circle">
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
      getData={getModel}
      loading={loading}
      hascreate
      dependencies={[page, limit, condition]}
      modelName="quytaichinh"
      title="Quỹ"
      Form={Form}
      formType="Modal"
      widthDrawer={600}
      scroll={{ x: 600 }}
    />
  );
};

export default QuyTaiChinhPage;
