import TableBase from '@/components/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { IColumn } from '@/utils/interfaces';
import { FileSyncOutlined, SyncOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Select, Tag, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableGioNCKH from '../../components/TableThongKeGioNCKH';

const DanhSachXacNhanGio = () => {
  const {
    getGioNghienCuuKhoaHocPageableModel,
    page,
    limit,
    condition,
    loading,
    setRecordGioNghienCuuKhoaHoc,
    recordGioNghienCuuKhoaHoc,
    duyetTongGioNCKHModel,
    duyetAllTongGioNCKHModel,
  } = useModel('khaibaonckh');
  const [visible, setVisible] = useState<boolean>(false);
  const {
    record: recordDotKhaiBao,
    setRecord,
    danhSach: danhSachDot,
    getAllModel,
  } = useModel('dotkhaibaokhcn');

  useEffect(() => {
    if (danhSachDot.length === 0) getAllModel(true);
  }, []);

  const getData = () => {
    if (recordDotKhaiBao?._id) getGioNghienCuuKhoaHocPageableModel(recordDotKhaiBao._id);
  };

  const column: IColumn<KhaiBaoNCKH.GioNghienCuuKhoaHoc>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên giảng viên',
      dataIndex: 'ten',
      width: 200,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã giảng viên',
      dataIndex: 'maDinhDanh',
      width: 150,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Tổng giờ',
      width: 120,
      align: 'center',
      render: (record) => {
        const tongGio: number = record?.gioQuyDoiCongTrinh.reduce((sum: number, gio: any) => {
          return sum + gio.danhSachGioQuyDoi.tongGio.soGio;
        }, 0);
        return (
          <a
            onClick={() => {
              setRecordGioNghienCuuKhoaHoc(record);
              setVisible(true);
            }}
          >
            {tongGio?.toFixed(2)}
          </a>
        );
      },
    },
    {
      title: 'Trạng thái xác nhận',
      width: 200,
      align: 'center',
      dataIndex: 'daXacNhan',
      search: 'filterString',
      render: (val) => (
        <Tag color={val ? 'green' : 'red'}>{val ? 'Đã xác nhận' : 'Chưa xác nhận'}</Tag>
      ),
    },
    {
      title: 'Trạng thái đồng bộ',
      width: 200,
      align: 'center',
      dataIndex: 'daDuyet',
      search: 'filterString',
      render: (val) => (
        <Tag color={val ? 'green' : 'red'}>{val ? 'Đã đồng bộ' : 'Chưa đồng bộ'}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      width: 100,
      align: 'center',
      render: (record: KhaiBaoNCKH.GioNghienCuuKhoaHoc) => (
        <Popconfirm
          disabled={!record.daXacNhan || record.daDuyet}
          title={'Bạn có chắc chắn đồng bộ dữ liệu sang ecounts?'}
          onConfirm={() => {
            duyetTongGioNCKHModel(record._id, getData);
          }}
        >
          <Tooltip title="Đồng bộ">
            <Button
              disabled={!record.daXacNhan || record.daDuyet}
              shape="circle"
              icon={<SyncOutlined />}
            />
          </Tooltip>
        </Popconfirm>
      ),
    },
  ];

  const handleCancelModal = () => {
    setVisible(false);
    setRecordGioNghienCuuKhoaHoc(undefined);
  };

  const handleDuyetAll = () => {
    if (recordDotKhaiBao?._id) duyetAllTongGioNCKHModel(recordDotKhaiBao._id, getData);
  };

  return (
    <>
      <TableBase
        title="Danh sách xác nhận giờ"
        columns={column}
        modelName={'khaibaonckh'}
        loading={loading}
        getData={getData}
        dependencies={[page, limit, condition, recordDotKhaiBao?._id]}
        dataState="danhSachGioNghienCuuKhoaHoc"
      >
        <Select
          value={recordDotKhaiBao?._id}
          onChange={(val) => {
            setRecord(danhSachDot.find((item) => item._id === val));
          }}
          style={{ width: 220, marginRight: 8 }}
          options={danhSachDot.map((item) => ({
            label: item.tenDotKhaiBao,
            value: item._id,
          }))}
        />
        <Popconfirm
          onConfirm={handleDuyetAll}
          title={'Bạn có chắc chắn đồng bộ tất cả dữ liệu sang ecounts?'}
        >
          <Button icon={<FileSyncOutlined />} type="primary">
            Đồng bộ tất cả
          </Button>
        </Popconfirm>
      </TableBase>
      <Modal
        footer={
          <Button type="primary" onClick={handleCancelModal}>
            OK
          </Button>
        }
        title={`${recordGioNghienCuuKhoaHoc?.ten} - ${recordGioNghienCuuKhoaHoc?.maDinhDanh}`}
        width={900}
        visible={visible}
        onCancel={handleCancelModal}
      >
        <TableGioNCKH isView />
      </Modal>
    </>
  );
};

export default DanhSachXacNhanGio;
