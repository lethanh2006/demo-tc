import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Modal, Table, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import TableDienGiaiGioNghienCuu from './TableDienGiaiGioNghienCuu';

const TableQuyDoiGioNCKH = () => {
  const { record, setDanhSachDienGiaiGioNghienCuu } = useModel('khaibaonckh');
  const [visible, setVisible] = useState<boolean>(false);
  const [recordTinhGio, setRecordTinhGio] = useState<KhaiBaoNCKH.RecordTinhGioNCKH>();
  const onCancel = () => {
    setVisible(false);
  };
  const columns: IColumn<KhaiBaoNCKH.RecordTinhGioNCKH>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ và tên',
      dataIndex: 'hoVaTen',
      width: 200,
      align: 'center',
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanh',
      width: 200,
      align: 'center',
    },
    {
      title: 'Tổng giờ',
      dataIndex: ['tongGio', 'soGio'],
      width: 100,
      align: 'center',
    },
    {
      title: 'Diễn giải',
      dataIndex: ['tongGio', 'congThucTinh'],
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 80,
      fixed: 'right',
      render: (recordTinhGioTemp: KhaiBaoNCKH.RecordTinhGioNCKH) => (
        <Tooltip title="Xem chi tiết">
          <Button
            onClick={() => {
              setDanhSachDienGiaiGioNghienCuu(recordTinhGioTemp?.gioNCKH ?? []);
              setRecordTinhGio(recordTinhGioTemp);
              setVisible(true);
            }}
            size="small"
            shape="circle"
            type="primary"
            icon={<EyeOutlined />}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <>
      <Table
        size="small"
        scroll={{ x: 1000 }}
        pagination={false}
        columns={columns}
        dataSource={record?.tinhGioNCKH?.map((item, index) => ({ ...item, index: index + 1 }))}
      />
      <Modal
        footer={
          <Button type="primary" onClick={onCancel}>
            OK
          </Button>
        }
        width={1100}
        title="Chi tiết"
        visible={visible}
        onCancel={onCancel}
      >
        <div>
          <b>Số giờ quy đổi:</b> {recordTinhGio?.tongGio.soGio}
        </div>
        <div>
          <b>Ghi chú số giờ:</b> {recordTinhGio?.tongGio?.congThucTinh}
        </div>
        <div>
          <b>Diễn giải chi tiết:</b>
        </div>
        <TableDienGiaiGioNghienCuu mode="view" />
      </Modal>
    </>
  );
};

export default TableQuyDoiGioNCKH;
