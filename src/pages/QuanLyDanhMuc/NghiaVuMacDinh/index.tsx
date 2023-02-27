import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const NghiaVuMacDinh = () => {
  const {
    getNghiaVuMacDinhPageableModel,
    page,
    loading,
    limit,
    condition,
    setEdit,
    setVisibleForm,
    setRecord,
    deleteNghiaVuMacDinhModel,
  } = useModel('nghiavumacdinh');

  const columns: IColumn<NghiaVuMacDinh.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Chức danh',
      dataIndex: 'chucDanh',
      width: 100,
      align: 'center',
    },
    {
      title: 'Học hàm',
      dataIndex: 'hocHam',
      width: 100,
      align: 'center',
    },
    {
      title: 'Học vị',
      dataIndex: 'hocVi',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giờ công tác khác',
      dataIndex: 'congTacKhac',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giờ giảng dạy',
      dataIndex: 'giangDay',
      width: 100,
      align: 'center',
    },

    {
      title: 'Giờ nghiên cứu khoa học',
      dataIndex: 'nghienCuuKhoaHoc',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giờ tự bồi dưỡng',
      dataIndex: 'tuBoiDuong',
      width: 100,
      align: 'center',
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 150,
      fixed: 'right',
      render: (record: NghiaVuMacDinh.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setEdit(true);
                setRecord(record);
                setVisibleForm(true);
              }}
              type="default"
              shape="circle"
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => deleteNghiaVuMacDinhModel(record._id)}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button type="primary" shape="circle">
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
      hascreate
      getData={getNghiaVuMacDinhPageableModel}
      modelName="nghiavumacdinh"
      title="Quản lý nghĩa vụ mặc định"
      loading={loading}
      columns={columns}
      dependencies={[page, limit, condition]}
      Form={Form}
    />
  );
};

export default NghiaVuMacDinh;
