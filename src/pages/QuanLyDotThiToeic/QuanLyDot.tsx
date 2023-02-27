import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Button, Divider, Tooltip, Popconfirm } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import FormToeic from './components/Form';
export default () => {
  const {
    setEdit,
    setRecord,
    loading,
    page,
    limit,
    condition,
    setVisibleForm,
    getDotDangKyThiToeicModel,
    deleteDotDangKyThiToeicModel,
  } = useModel('quanlydottoeic');

  const columns: IColumn<DangKyDotThiToeic.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Địa điểm',
      dataIndex: 'diaDiem',
      width: 200,
      align: 'center',
    },

    {
      title: 'Ngày mở đăng ký',
      dataIndex: 'ngayMoDangKy',
      width: 200,
      align: 'center',
      render: (val) => <p>{moment(val).format('DD-MM-YYYY')}</p>,
    },
    {
      title: 'Ngày đóng đăng ký',
      dataIndex: 'ngayDongDangKy',
      width: 200,
      align: 'center',
      render: (val) => <p>{moment(val).format('DD-MM-YYYY')}</p>,
    },

    {
      title: 'Thời gian thi',
      width: 200,
      align: 'center',
      render: (record: DangKyDotThiToeic.Record) => (
        <p>
          {moment(record?.gioThi).format('HH:mm')}&nbsp;
          {moment(record?.ngayThi).format('DD-MM-YYYY')}
        </p>
      ),
    },
    {
      title: 'Ngày trả kết quả',
      dataIndex: 'ngayTraKetQua',
      width: 200,
      align: 'center',
      render: (val) => <p>{moment(val).format('DD-MM-YYYY')}</p>,
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (record: DangKyDotThiToeic.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setEdit(true);
                setVisibleForm(true);
              }}
              icon={<EditOutlined />}
              shape="circle"
            />
          </Tooltip>

          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn chắc chắn muốn xóa?"
              onConfirm={() => {
                deleteDotDangKyThiToeicModel(record?._id);
              }}
            >
              <Button type="primary" icon={<DeleteOutlined />} shape="circle" />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div>
      <TableBase
        title="Quản lý đợt đăng ký thi Toeic"
        columns={columns}
        getData={getDotDangKyThiToeicModel}
        dependencies={[page, limit, condition]}
        modelName="quanlydottoeic"
        loading={loading}
        Form={FormToeic}
        hascreate={true}
        formType="Drawer"
        widthDrawer="50%"
      />
    </div>
  );
};
