import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ETrangThaiDiemDanhHoiDongQLKH, TagColor } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Input, Table, Tag } from 'antd';
import { useRef } from 'react';
import { useModel } from 'umi';
import FormItemTrangThaiDiemDanh from './FormItemTrangThaiDiemDanh';

const TableDiemDanh = () => {
  const { danhSachThanhVienHoiDong, setDanhSachThanhVienHoiDong } = useModel('hoidongkhcn');
  const totalRef = useRef<any>();

  const columns: IColumn<DeTaiKHCN.ThanhVienKHCN>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'ten',
      width: 200,
      render: (text, record) => {
        return (
          <Tag color={record.color.color} style={{ color: record.color.text }}>
            {text}
          </Tag>
        );
      },
    },
    {
      title: 'Chức vụ hội đồng',
      dataIndex: 'chucVuHoiDong',
      width: 200,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThaiDiemDanh',
      align: 'center',
      render: (val, record) => <FormItemTrangThaiDiemDanh record={record} />,
    },
  ];

  const onClickTatCaCoMat = () => {
    setDanhSachThanhVienHoiDong(
      danhSachThanhVienHoiDong.map((item) => ({
        ...item,
        color: TagColor.GREEN,
        trangThaiDiemDanh: ETrangThaiDiemDanhHoiDongQLKH.CO_MAT,
      })) ?? [],
    );
  };

  return (
    <div className="table-base">
      <Button size="small" onClick={onClickTatCaCoMat} icon={<CheckOutlined />} type="primary">
        Tất cả có mặt
      </Button>
      <div className="total">
        Tổng số:
        <Input size="small" ref={totalRef} value={danhSachThanhVienHoiDong?.length ?? 0} readOnly />
      </div>
      <Table
        rowKey={(item) => {
          return item?.userId;
        }}
        onChange={() => {
          totalRef?.current?.focus();
        }}
        pagination={{
          showSizeChanger: true,
          pageSizeOptions: ['10', '25', '50', '100'],
        }}
        columns={columns}
        size="small"
        dataSource={danhSachThanhVienHoiDong?.map((item, index) => ({
          ...item,
          index,
        }))}
      />
    </div>
  );
};

export default TableDiemDanh;
