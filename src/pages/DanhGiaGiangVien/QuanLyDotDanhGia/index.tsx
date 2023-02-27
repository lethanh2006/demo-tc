/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const QuanLyDotDanhGia = () => {
  const {
    loading,
    setEdit,
    setVisibleForm,
    setRecord,
    delDotDanhGiaModel,
    getAllDotDanhGiaModel,
    kichHoatDotDanhGiaModel,
    page,
    limit,
    condition,
  } = useModel('quanlydotdanhgia');

  const handleEdit = (record: QuanLyDotDanhGia.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const handleKichHoat = (record: QuanLyDotDanhGia.Record, val: boolean) => {
    kichHoatDotDanhGiaModel(record?._id, val);
  };

  const columns: IColumn<QuanLyDotDanhGia.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      align: 'left',
      width: 200,
      search: 'search',
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
      align: 'left',
      width: 200,
    },
    {
      title: 'Kỳ học',
      dataIndex: 'maKyHoc',
      align: 'center',
      width: 100,
    },
    // {
    //   title: 'Thời bắt đầu',
    //   dataIndex: 'thoiGianBatDau',
    //   align: 'center',
    //   width: 120,
    //   render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
    // },
    // {
    //   title: 'Thời kết thúc',
    //   dataIndex: 'thoiGianKetThuc',
    //   align: 'center',
    //   width: 200,
    //   render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
    // },
    {
      title: 'Trạng thái',
      dataIndex: 'active',
      align: 'center',
      width: 120,
      render: (val, record: QuanLyDotDanhGia.Record) => (
        <Switch
          checkedChildren="Mở"
          unCheckedChildren="Mở"
          checked={val}
          onChange={() => {
            handleKichHoat(record, !val);
          }}
        />
      ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      fixed: 'right',
      render: (record: QuanLyDotDanhGia.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Chỉnh sửa">
                <Button
                  onClick={() => handleEdit(record)}
                  type="default"
                  shape="circle"
                  disabled={record?.active}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => delDotDanhGiaModel(record._id)}
                  title="Bạn có chắc chắn muốn xóa chủ đề này"
                >
                  <Button type="primary" shape="circle" disabled={record?.active}>
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="primary" icon={<EditOutlined />} />
        </Popover>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      getData={getAllDotDanhGiaModel}
      loading={loading}
      hascreate
      dependencies={[page, limit, condition]}
      modelName="quanlydotdanhgia"
      title="Quản lý đợt đánh giá giảng viên"
      Form={Form}
    />
  );
};

export default QuanLyDotDanhGia;
