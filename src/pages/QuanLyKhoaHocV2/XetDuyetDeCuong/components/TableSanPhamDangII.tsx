import Paragraph from '@/components/Paragraph';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EDangSanPham } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Modal, Table, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import ViewDeTailSanPhamDeCuong from './ViewDetailSanPhamDeCuong';

const TableSanPhamDangII = () => {
  const { setRecordSanPhamDeCuong, danhSachSanPhamDeCuong, recordSanPhamDeCuong } =
    useModel('detaikhcn');

  const [visibleViewDetail, setVisibleViewDetail] = useState<boolean>(false);

  const viewRecord = (record: DeTaiKHCN.SanPhamDeCuong) => {
    setRecordSanPhamDeCuong(record);
    setVisibleViewDetail(true);
  };

  const onCell = (record: DeTaiKHCN.SanPhamDeCuong) => ({
    onClick: () => viewRecord(record),
    style: { cursor: 'pointer' },
  });

  const onCancelViewDetail = () => {
    setVisibleViewDetail(false);
  };

  const columns: IColumn<DeTaiKHCN.SanPhamDeCuong>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'tenSanPham',
      // width: 250,
      align: 'left',
      onCell,
      render: (val: string) => Paragraph(val, 3),
    },

    {
      title: 'Yêu cầu cụ thể cần đạt',
      dataIndex: 'yeuCauLoai23',
      width: 400,
      align: 'center',
      onCell,
      render: (val: string) => Paragraph(val, 3),
    },

    {
      title: 'Chú thích',
      dataIndex: 'chuThichYeuCau',
      width: 200,
      align: 'center',
      render: (val: string) => Paragraph(val, 3),
      onCell,
    },
    {
      title: 'Thao tác',
      width: 80,
      align: 'center',
      fixed: 'right',
      render: (record) => (
        <Tooltip title="Xem chi tiết">
          <Button
            size="small"
            type="primary"
            shape="circle"
            icon={<EyeOutlined />}
            onClick={() => {
              viewRecord(record);
            }}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <Table
        scroll={{ x: 1000 }}
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSachSanPhamDeCuong
          .filter((item) => item.dangSanPham !== EDangSanPham.DANG_SAN_PHAM_I)
          .map((item, index: number) => ({
            ...item,
            index: index,
          }))}
      />
      <Modal
        width={900}
        title="Thông tin chi tiết"
        footer={
          <Button type="primary" onClick={onCancelViewDetail}>
            OK
          </Button>
        }
        visible={visibleViewDetail}
        onCancel={onCancelViewDetail}
      >
        {recordSanPhamDeCuong && <ViewDeTailSanPhamDeCuong record={recordSanPhamDeCuong} />}
      </Modal>
    </div>
  );
};

export default TableSanPhamDangII;
