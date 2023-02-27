import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Table, Tooltip } from 'antd';
import { useMemo } from 'react';
import { useModel } from 'umi';
import FormDuToanKinhPhi from './FormDuToanKinhPhi';

// import ViewDeTailCongTacVien from './ViewDetailCongTacVien';

const TableDuToanKinhPhi = (props: { mode: 'view' | 'edit' }) => {
  const {
    setRecordDuToanKinhPhi,
    danhSachDuToanKinhPhi,
    setDanhSachDuToanKinhPhi,
    visibleFormDuToanKinhPhi,
    setVisibleFormDuToanKinhPhi,
    setEditDuToanKinhPhi,
  } = useModel('detaikhcn');

  const onCancelForm = () => {
    setVisibleFormDuToanKinhPhi(false);
  };

  const columns: IColumn<DeTaiKHCN.DuToanKinhPhi>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => (val >= 0 ? <div>{val + 1}</div> : ''),
      // onCell,
    },
    {
      title: 'Nội dung các khoản chi',
      dataIndex: 'noiDungKhoanChi',
      // width: 200,
      align: 'center',
      // onCell,
    },

    {
      title: 'Thành tiền (VNĐ)',
      dataIndex: 'thanhTien',
      width: 200,
      align: 'center',
      render: (val) => currencyFormat(val),
      // onCell,
    },
    {
      title: 'Thao tác',
      width: 120,
      align: 'center',
      hide: props.mode === 'view',
      fixed: 'right',
      render: (record) =>
        record.index < 0 ? (
          ''
        ) : (
          <>
            <Tooltip title="Chỉnh sửa">
              <Button
                onClick={() => {
                  setRecordDuToanKinhPhi(record);
                  setEditDuToanKinhPhi(true);
                  setVisibleFormDuToanKinhPhi(true);
                }}
                size="small"
                shape="circle"
                icon={<EditOutlined />}
              />
            </Tooltip>
            <Divider type="vertical" />
            <Tooltip title="Xóa">
              <Popconfirm
                title="Bạn có chắc chắn muốn xóa?"
                onConfirm={() => {
                  const listTemp = [...danhSachDuToanKinhPhi];
                  listTemp.splice(record.index, 1);
                  setDanhSachDuToanKinhPhi(listTemp);
                }}
              >
                <Button size="small" shape="circle" type="primary" icon={<DeleteOutlined />} />
              </Popconfirm>
            </Tooltip>
          </>
        ),
    },
  ];

  const tongKinhPhi = useMemo(() => {
    let tong = 0;
    danhSachDuToanKinhPhi.map((item) => {
      tong += item?.thanhTien ?? 0;
    });
    return tong;
  }, [danhSachDuToanKinhPhi.length]);

  return (
    <div>
      {props.mode === 'edit' && (
        <Button
          onClick={() => {
            setVisibleFormDuToanKinhPhi(true);
            setRecordDuToanKinhPhi(undefined);
            setEditDuToanKinhPhi(false);
          }}
          size="small"
          style={{ marginBottom: 8 }}
          type="primary"
          icon={<PlusCircleOutlined />}
        >
          Thêm mới
        </Button>
      )}
      <Table
        rowKey={(record) => record.index}
        rowClassName={(record) => (record.index >= 0 ? '' : 'sum-table')}
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={
          danhSachDuToanKinhPhi.length
            ? [
                ...danhSachDuToanKinhPhi.map((item, index: number) => ({
                  ...item,
                  index: index,
                })),
                {
                  index: -1,
                  noiDungKhoanChi: 'Tổng',
                  thanhTien: tongKinhPhi,
                },
              ]
            : []
        }
      />
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={500}
        footer={false}
        onCancel={onCancelForm}
        visible={visibleFormDuToanKinhPhi}
      >
        <FormDuToanKinhPhi />
      </Modal>
    </div>
  );
};

export default TableDuToanKinhPhi;
