import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import type { IColumn } from '@/utils/interfaces';
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Table, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormCongTacVien from './FormCongTacVien';
import ViewDeTailCongTacVien from './ViewDetailCongTacVien';

const TableCongTacVien = (props: {
  mode: 'view' | 'edit';
  fieldName: 'CongTacVien' | 'ThanhVienHoiDong' | 'ThanhVienThamDu';
  modelName: any;
}) => {
  const { fieldName, modelName } = props;
  const model = useModel(modelName);
  const { record: recordHoiDong, exportDSThanhVienHoiDongModel, loading } = useModel('hoidongkhcn');

  const danhSach = model[`danhSach${fieldName}`];
  const setDanhSach = model[`setDanhSach${fieldName}`];
  const visibleForm = model[`visibleForm${fieldName}`];
  const setVisibleForm = model[`setVisibleForm${fieldName}`];
  const setRecord = model[`setRecord${fieldName}`];
  const recordThanhVien = model[`record${fieldName}`];
  const setEdit = model[`setEdit${fieldName}`];

  const [visibleViewDetail, setVisibleViewDetail] = useState<boolean>(false);

  const viewRecord = (record: DeTaiKHCN.ThanhVienKHCN) => {
    setRecord(record);
    setVisibleViewDetail(true);
  };

  const onCell = (record: DeTaiKHCN.ThanhVienKHCN) => ({
    onClick: () => viewRecord(record),
    style: { cursor: 'pointer' },
  });

  const onCancelFormCtv = () => {
    setVisibleForm(false);
  };

  const onCancelViewDetail = () => {
    setVisibleViewDetail(false);
  };

  const columns: IColumn<DeTaiKHCN.ThanhVienKHCN>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'ten',
      width: 200,
      align: 'center',
      onCell,
    },
    {
      title: 'Chức vụ',
      dataIndex: 'chucVu',
      width: 200,
      align: 'center',
      hide: ['CongTacVien', 'ThanhVienHoiDong'].includes(props.fieldName),
      render: (val) => <div>{val && val !== 'false' ? val : ''}</div>,
      onCell,
    },
    {
      title: 'Chức vụ',
      dataIndex: 'chucVuHoiDong',
      width: 200,
      align: 'center',
      hide: ['CongTacVien', 'ThanhVienThamDu'].includes(props.fieldName),
      render: (val) => <div>{val}</div>,
      onCell,
    },
    {
      title: 'Đơn vị công tác',
      dataIndex: 'tenDonVi',
      width: 200,
      align: 'center',
      hide: ['CongTacVien', 'ThanhVienHoiDong'].includes(props.fieldName),
      onCell,
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      width: 200,
      align: 'center',
      onCell,
    },

    {
      title: 'Địa chỉ công tác',
      dataIndex: 'diaChi',
      width: 200,
      align: 'center',
      hide: ['ThanhVienHoiDong', 'ThanhVienThamDu'].includes(props.fieldName),
      onCell,
    },
    {
      title: 'Thao tác',
      width: 140,
      align: 'center',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setEdit(true);
                setVisibleForm(true);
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
                const listTemp = [...danhSach];
                listTemp.splice(record.index, 1);
                setDanhSach(listTemp);
              }}
            >
              <Button size="small" shape="circle" type="primary" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
    {
      title: 'Thao tác',
      width: 80,
      align: 'center',
      hide: props.mode !== 'view',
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
      {props.mode === 'edit' && (
        <Button
          onClick={() => {
            setVisibleForm(true);
            setRecord(undefined);
            setEdit(false);
          }}
          size="small"
          style={{ marginBottom: 8, marginRight: 8 }}
          type="primary"
          icon={<PlusCircleOutlined />}
        >
          Thêm mới
        </Button>
      )}
      {props.fieldName === 'ThanhVienHoiDong' && recordHoiDong?._id && (
        <Button
          loading={loading}
          onClick={() => {
            exportDSThanhVienHoiDongModel(recordHoiDong._id);
          }}
          size="small"
          style={{ marginBottom: 8 }}
          type="primary"
          icon={<ExportOutlined />}
        >
          Xuất DS
        </Button>
      )}
      <Table
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSach.map((item: DeTaiKHCN.Record, index: number) => ({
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
        <ViewDeTailCongTacVien fieldName={props.fieldName} record={recordThanhVien} />
      </Modal>
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={700}
        footer={false}
        onCancel={onCancelFormCtv}
        visible={visibleForm}
      >
        <FormCongTacVien modelName={props.modelName} fieldName={props.fieldName} />
      </Modal>
    </div>
  );
};

export default TableCongTacVien;
