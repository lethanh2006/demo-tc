import Table from '@/components/Table/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormGiangVienHD from './FormGiangVienHD';

const TableGiangVienHD = () => {
  const {
    setEditThanhVien,
    setVisibleFormThanhVien,
    setRecordThanhVien,
    danhSachThanhVien,
    setDanhSachThanhVien,
    visibleFormThanhVien,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.ThanhVien>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: ['nguoiKhaiBao', 'hoVaTen'],
      width: 200,
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 150,
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setEditThanhVien(true);
                setVisibleFormThanhVien(true);
                setRecordThanhVien(record);
              }}
              shape="circle"
              icon={<EditOutlined />}
              type="primary"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                const listThanhVienTemp = [...danhSachThanhVien];
                listThanhVienTemp.splice(record.index - 1, 1);
                setDanhSachThanhVien(listThanhVienTemp);
              }}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        otherProps={{
          pagination: false,
          size: 'small',
        }}
        data={danhSachThanhVien?.map((item, index) => ({
          ...item,
          index: index + 1,
        }))}
        columns={columns?.filter((item) => item.hide !== true)}
      >
        <Button
          style={{ marginBottom: 8 }}
          type="primary"
          onClick={() => {
            setVisibleFormThanhVien(true);
            setEditThanhVien(false);
            setRecordThanhVien(undefined);
          }}
        >
          Thêm mới
        </Button>
      </Table>
      <Modal
        destroyOnClose
        visible={visibleFormThanhVien}
        onCancel={() => {
          setVisibleFormThanhVien(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormGiangVienHD />
      </Modal>
    </>
  );
};

export default TableGiangVienHD;
