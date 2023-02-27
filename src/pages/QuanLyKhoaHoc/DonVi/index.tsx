/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormDonVi from './components/Form';

const DonVi = () => {
  const {
    page,
    limit,
    getDonViModel,
    condition,
    loading,
    deleteDonViModel,
    setRecord,
    setEdit,
    setVisibleForm,
  } = useModel('donviquanlykhoahoc');
  const columns: IColumn<QuanLyKhoaHoc.DonVi>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đơn vị',
      align: 'center',
      width: 200,
      render: (record: QuanLyKhoaHoc.DonVi) => (
        <div>
          {record.tenDonViDayDu ?? ''} ({record?.tenDonViVietTat ?? ''})
        </div>
      ),
    },
    {
      title: 'Trưởng đơn vị',
      dataIndex: 'truongDonVi',
      align: 'center',
      width: 200,
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      align: 'center',
      width: 200,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (record: QuanLyKhoaHoc.DonVi) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setEdit(true);
                setVisibleForm(true);
              }}
              type="primary"
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                deleteDonViModel(record?._id ?? '');
              }}
              title="Bạn có chắc chắn xóa?"
            >
              <Button icon={<DeleteOutlined />} shape="circle" />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <>
      <TableBase
        title="Quản lý đơn vị đăng ký đề tài"
        hascreate
        Form={FormDonVi}
        columns={columns}
        modelName="donviquanlykhoahoc"
        getData={getDonViModel}
        dependencies={[page, limit, condition]}
        loading={loading}
      />
    </>
  );
};

export default DonVi;
