/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormNhomDeTai from './components/Form';

const NhomDeTai = () => {
  const {
    page,
    limit,
    getNhomDeTaiModel,
    condition,
    loading,
    deleteNhomDeTaiModel,
    setRecord,
    setEdit,
    setVisibleForm,
  } = useModel('nhomdetai');
  const columns: IColumn<QuanLyKhoaHoc.NhomDeTai>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Nhóm đề tài',
      dataIndex: 'nhomDeTai',
      align: 'center',
      width: 200,
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (record: QuanLyKhoaHoc.NhomDeTai) => (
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
                deleteNhomDeTaiModel(record?._id);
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
        title="Quản lý nhóm đề tài"
        hascreate
        Form={FormNhomDeTai}
        columns={columns}
        modelName="nhomdetai"
        getData={getNhomDeTaiModel}
        dependencies={[page, limit, condition]}
        loading={loading}
      />
    </>
  );
};

export default NhomDeTai;
