import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Divider, Tooltip, Popconfirm, Tag, Modal, Table, Descriptions } from 'antd';
import { useModel } from 'umi';
import { useState } from 'react';
import moment from 'moment';

export default () => {
  const {
    setRecord,
    loading,
    getDangKySachEdPageableModel,
    page,
    limit,
    condition,
    deleteDangKySachEdModel,
    getExportDangKySachEdModel,
  } = useModel('dangkysached');
  const { record } = useModel('dotdangkyed');
  const [recordDon, setRecordDon] = useState<DangKySachEd.Record>();
  const [visible, setVisible] = useState<boolean>(false);

  const handleExport = () => {
    getExportDangKySachEdModel(record?._id ?? '');
  };

  const columns: IColumn<DangKySachEd.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      // width: 150,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'maSv',
      // width: 100,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã lớp hành chính',
      dataIndex: 'maLopHanhChinh',
      // width: 100,
      align: 'center',
      search: 'search',
    },

    {
      title: 'Trạng thái thanh toán',
      dataIndex: 'trangThaiThanhToan',
      // width: 120,
      align: 'center',
      render: (val) => (
        <>
          {val === 'Đã thanh toán đủ' ? (
            <Tag color="#87d068">Đã thanh toán đủ</Tag>
          ) : (
            <Tag color="red">Chưa thanh toán đủ</Tag>
          )}
        </>
      ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      width: 120,

      render: (record: DangKySachEd.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setRecordDon(record);
                setVisible(true);
              }}
              shape="circle"
              icon={<EyeOutlined />}
            />
          </Tooltip>

          {/* <Divider type="vertical" />
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setVisibleForm(true);
              }}
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip> */}

          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn chắc chắn muốn xóa?"
              onConfirm={() => {
                deleteDangKySachEdModel(record?._id).then(() => {
                  getDangKySachEdPageableModel(record?.dotDangKy ?? '');
                });
              }}
            >
              <Button type="primary" icon={<DeleteOutlined />} shape="circle" />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  const columnsHocPhan: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên học phần',
      dataIndex: 'tenHocPhan',
      align: 'center',
    },
    {
      title: 'Nhóm học phần',
      dataIndex: 'nhomHocPhan',
      align: 'center',
    },
    {
      title: 'Tên giảng viên',
      dataIndex: 'tenGiangVien',
      align: 'center',
    },
    {
      title: 'Mã giảng viên',
      dataIndex: 'maGiangVien',
      align: 'center',
    },
  ];

  return (
    <div>
      <TableBase
        title="Quản lý đăng ký sách ED"
        columns={columns}
        getData={() => getDangKySachEdPageableModel(record?._id ?? '')}
        dependencies={[page, limit, condition]}
        modelName="dangkysached"
        loading={loading}
        // Form={FormComponent}
        hascreate={false}
        formType="Drawer"
        widthDrawer="50%"
      >
        <Button type="primary" onClick={() => handleExport()}>
          Xuất danh sách
        </Button>
      </TableBase>
      <Modal
        width="900px"
        bodyStyle={{ padding: '16px' }}
        destroyOnClose
        title="Chi tiết"
        okText="Đóng"
        footer={<Button onClick={() => setVisible(false)}>Đóng</Button>}
        visible={visible}
        onCancel={() => setVisible(false)}
      >
        <Descriptions bordered column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 }}>
          <Descriptions.Item label="Họ tên">{recordDon?.hoTen}</Descriptions.Item>
          <Descriptions.Item label="Mã sinh viên">{recordDon?.maSv}</Descriptions.Item>
          <Descriptions.Item label="Mã lớp">{recordDon?.maLopHanhChinh}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái thanh toán">
            {' '}
            {recordDon?.trangThaiThanhToan === 'Đã thanh toán đủ' ? (
              <Tag color="#87d068">Đã thanh toán đủ</Tag>
            ) : (
              <Tag color="red">Chưa thanh toán đủ</Tag>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Mã hóa đơn">{recordDon?.identityCode}</Descriptions.Item>
          <Descriptions.Item label="Ngày sinh">
            {recordDon?.ngaySinh && moment(recordDon?.ngaySinh).format('DD/MM/YYYY')}
          </Descriptions.Item>
          <Descriptions.Item label="Loại tài khoản">
            {recordDon?.loaiTaiKhoanEd === '3Thang'
              ? '3 Tháng'
              : recordDon?.loaiTaiKhoanEd === '6Thang'
              ? '6 Tháng'
              : '12 Tháng'}
          </Descriptions.Item>
        </Descriptions>
        <h3 style={{ marginTop: '20px' }}>Danh sách học phần đăng ký</h3>
        {recordDon && recordDon?.hocPhanDangKy?.length > 0 ? (
          <Table
            dataSource={
              recordDon?.hocPhanDangKy?.map((value, index) => {
                return { ...value, index: index + 1 };
              }) ?? ''
            }
            columns={columnsHocPhan}
            pagination={false}
          />
        ) : (
          'Học phần đăng ký trống'
        )}
      </Modal>
    </div>
  );
};
