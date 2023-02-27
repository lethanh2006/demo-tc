import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Divider, Tooltip, Switch, Popconfirm, Modal, Typography, message } from 'antd';
import moment from 'moment';
import FormEd from './components/Form';
import { useModel } from 'umi';
import QuanLyDonDangKyEd from '../QuanLyDonDangKy/Quanlydangky';
export default () => {
  const {
    loading,
    setEdit,
    setVisibleForm,
    setRecord,
    limit,
    page,
    condition,
    getDotDangKyEdPageableModel,
    getDotDangKyEdTheoIdModel,
    deleteDotDangKyEdModel,
    putKichHoatDotDangKyEdModel,
    putKetThucDotDangKyEdModel,
  } = useModel('dotdangkyed');

  const { visible, setVisible } = useModel('dangkysached');

  const columns: IColumn<DotDangKyEd.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đợt',
      dataIndex: 'tenDot',
      width: 200,
      align: 'center',
      search: 'search',
      render: (val) => (
        <Typography.Paragraph
          style={{ marginBottom: 0 }}
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem thêm</span> }}
        >
          {val}
        </Typography.Paragraph>
      ),
    },
    {
      title: 'Thời gian bắt đầu',
      dataIndex: 'ngayBatDau',
      width: 200,
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },

    {
      title: 'Thời gian kết thúc',
      dataIndex: 'ngayKetThuc',
      width: 200,
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },
    {
      title: 'Hình thức đào tạo',
      dataIndex: 'hinhThucDaoTaoId',
      width: 200,
      align: 'center',
      render: (val) => (
        <p>
          {val === 8
            ? 'Đại học chính quy'
            : val === 7
            ? 'Đại học từ xa'
            : val === 6
            ? 'Vừa học vừa làm'
            : ' Bồi dưỡng ngắn hạn'}
        </p>
      ),
    },
    {
      title: 'Trạng thái',
      width: 200,
      align: 'center',
      render: (record: DotDangKyEd.Record) => (
        <>
          <Tooltip title="Hoạt động">
            <Switch
              checkedChildren="Mở"
              unCheckedChildren="Mở"
              checked={record?.active === true ? true : false}
              disabled={
                moment(record?.ngayKetThuc).isBefore(moment()) ||
                moment(record?.ngayBatDau).isAfter(moment())
                  ? true
                  : false
              }
              onClick={() => {
                if (moment(record?.ngayKetThuc).isBefore(moment())) {
                  getDotDangKyEdPageableModel();
                } else {
                  if (record?.active) {
                    putKetThucDotDangKyEdModel(record?._id);
                  } else {
                    putKichHoatDotDangKyEdModel(record?._id);
                  }
                }
              }}
            ></Switch>
          </Tooltip>
        </>
      ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (record: DotDangKyEd.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setRecord(record);
                setVisible(true);
              }}
              shape="circle"
              type="primary"
              icon={<EyeOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                getDotDangKyEdTheoIdModel(record?._id).then((res) => {
                  if (res === null) {
                    message.info('Đợt không tồn tại!');
                    getDotDangKyEdPageableModel();
                  } else {
                    setRecord(record);
                    setEdit(true);
                    setVisibleForm(true);
                  }
                });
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
                setRecord(record);
                deleteDotDangKyEdModel(record._id);
              }}
              disabled={true}
            >
              <Button type="primary" icon={<DeleteOutlined />} shape="circle" disabled={true} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div>
      <TableBase
        title="Quản lý đợt đăng ký Ed"
        columns={columns}
        getData={getDotDangKyEdPageableModel}
        dependencies={[page, limit, condition]}
        modelName="dotdangkyed"
        loading={loading}
        Form={FormEd}
        hascreate={true}
        formType="Drawer"
        widthDrawer="50%"
      />
      <Modal
        width="1200px"
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        footer={<Button onClick={() => setVisible(false)}>Đóng</Button>}
        visible={visible}
        onCancel={() => setVisible(false)}
      >
        <QuanLyDonDangKyEd />
      </Modal>
    </div>
  );
};
