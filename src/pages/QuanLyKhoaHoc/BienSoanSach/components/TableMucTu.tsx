import Table from '@/components/Table/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormMucTu from './FormMucTu';

const TableMucTu = () => {
  const {
    setEditMucTu,
    setVisibleFormMucTu,
    setRecordMucTu,
    danhSachMucTu,
    setDanhSachMucTu,
    visibleFormMucTu,
  } = useModel('khaibaonckh');

  const columns: IColumn<KhaiBaoNCKH.MucTu>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: ['idTacGia', 'hoVaTen'],
      width: 200,
      align: 'center',
    },

    {
      title: 'Mục từ',
      dataIndex: ['mucTu'],
      width: 120,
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
                setEditMucTu(true);
                setVisibleFormMucTu(true);
                setRecordMucTu(record);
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
                const listMucTuTemp = [...danhSachMucTu];
                listMucTuTemp.splice(record.index - 1, 1);
                setDanhSachMucTu(listMucTuTemp);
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
        data={danhSachMucTu?.map((item, index) => ({
          ...item,
          index: index + 1,
        }))}
        columns={columns?.filter((item) => item.hide !== true)}
      >
        <Button
          style={{ marginBottom: 8 }}
          type="primary"
          onClick={() => {
            setVisibleFormMucTu(true);
            setEditMucTu(false);
            setRecordMucTu(undefined);
          }}
        >
          Thêm mới
        </Button>
      </Table>
      <Modal
        destroyOnClose
        visible={visibleFormMucTu}
        onCancel={() => {
          setVisibleFormMucTu(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormMucTu />
      </Modal>
    </>
  );
};

export default TableMucTu;
