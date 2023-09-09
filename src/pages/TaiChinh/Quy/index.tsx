import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const QuyTaiChinhPage = () => {
  const { setEdit, setVisibleForm, setRecord, getModel, page, limit, deleteModel } =
    useModel('quytaichinh');

  const handleEdit = (record: QuyTaiChinh.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const columns: IColumn<QuyTaiChinh.Record>[] = [
    {
      title: 'Mã khoản trích lập quỹ',
      dataIndex: 'maKhoanTrichLapQuy',
      align: 'center',
      width: 120,
      filterType: 'string',
    },
    {
      title: 'Tên khoản trích lập quỹ',
      dataIndex: 'tenKhoanTrichQuy',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Năm tài chính',
      dataIndex: 'namTaiChinh',
      align:'center',
      width: 80,
    },
    {
      title: 'Số tiền',
      dataIndex: 'soTienQuy',
      width: 80,
      render: (val, recordVal) => `${inputFormat(recordVal?.soTienQuy)} VNĐ`,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 90,
      fixed: 'right',
      render: (record: QuyTaiChinh.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="link" icon={<EditOutlined />} />
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => deleteModel(record._id, getModel)}
              title="Bạn có chắc chắn muốn xóa quỹ này?"
              placement="topLeft"
            >
              <Button danger type="link" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit]}
      modelName="quytaichinh"
      title="Quỹ"
      Form={Form}
      widthDrawer={600}
    />
  );
};

export default QuyTaiChinhPage;
