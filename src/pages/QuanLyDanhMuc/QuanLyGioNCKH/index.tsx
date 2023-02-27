import TableBase from '@/components/Table';
import TableGioNCKH from '@/pages/QuanLyKhoaHoc/components/TableThongKeGioNCKH';
import type { ThongKeNCKH } from '@/services/ThongKeNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { Modal } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const QuanLyGioNCKH = () => {
  const { getTinhGioNCKHPageableModel, page, loading, limit, condition, setDataThongKeGioNCKH } =
    useModel('thongkenckh');
  const { setRecordLyLich } = useModel('lylichkhoahoc');

  const [visible, setVisible] = useState<boolean>(false);
  const [record, setRecord] = useState<ThongKeNCKH.RecordThongKeChuyenVien>();
  const onCell = (recordThongKe: ThongKeNCKH.RecordThongKeChuyenVien) => ({
    onClick: () => {
      setRecordLyLich({ _id: recordThongKe?._id } as LyLichKhoaHoc.Record);
      setRecord(recordThongKe);
      setVisible(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<ThongKeNCKH.RecordThongKeChuyenVien>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Năm',
      dataIndex: 'nam',
      width: 100,
      align: 'center',
      render: (val) => <div>{val?.join('-')}</div>,
      search: 'search',
      typeDataSearch: 'number',
      notRegex: true,
      onCell,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanh',
      width: 120,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoVaTen',
      width: 200,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: 'tenDonVi',
      width: 200,
      align: 'center',
      onCell,
    },
    {
      title: 'Giờ NCKH',
      dataIndex: 'gio',
      width: 200,
      align: 'center',
      render: (val) => <b>{val}</b>,
      onCell,
    },
  ];

  return (
    <>
      <TableBase
        getData={getTinhGioNCKHPageableModel}
        modelName="thongkenckh"
        title="Quản lý giờ NCKH"
        loading={loading}
        columns={columns}
        dataState="danhSachThongKeGio"
        dependencies={[page, limit, condition]}
      />
      <Modal
        title={`${record?.hoVaTen} - ${record?.tenDonVi}`}
        footer={false}
        destroyOnClose
        width="1200px"
        onCancel={() => {
          setVisible(false);
          setDataThongKeGioNCKH([]);
        }}
        visible={visible}
      >
        <TableGioNCKH />
      </Modal>
    </>
  );
};

export default QuanLyGioNCKH;
