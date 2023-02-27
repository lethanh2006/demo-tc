import Table from '@/components/Table/TableLocalData';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormThanhVien from './FormThanhVien';

const TableThanhVien = (props: {
  mode: 'view' | 'edit';
  listVaiTro?: any;
  type: ELoaiCongTrinhKhoaHoc;
  addNewButton?: string;
}) => {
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
      width: 60,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: ['nguoiKhaiBao', 'hoVaTen'],
      width: 120,
      align: 'center',
    },
    {
      title: 'Mã định danh',
      dataIndex: ['nguoiKhaiBao', 'maDinhDanh'],
      width: 100,
      align: 'center',
    },
    {
      title: 'Đơn vị công tác',
      width: 150,
      align: 'center',
      render: (record) => <div>{record?.donViCongTac || record?.diaChiCongTac || ''}</div>,
    },
    {
      title: 'Vai trò',
      dataIndex: ['vaiTroKhcn'],
      width: 120,
      align: 'center',
    },
    {
      title: 'SĐT',
      dataIndex: ['soDienThoai'],
      width: 100,
      align: 'center',
    },
    {
      title: 'Email',
      dataIndex: ['email'],
      width: 120,
      align: 'center',
    },
    {
      title: 'Học hàm',
      dataIndex: ['hocHam'],
      width: 100,
      align: 'center',
    },
    {
      title: 'Học vị',
      dataIndex: ['hocVi'],
      width: 100,
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 80,
      fixed: 'right',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              size="small"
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
              <Button size="small" shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        hasCreateButton={props.mode === 'edit'}
        otherProps={{
          pagination: false,
          size: 'small',
          scroll: { x: 1200 },
          footer:
            props.mode === 'view'
              ? undefined
              : () => (
                  <small>
                    Lưu ý: Giảng viên/cán bộ không cần tự thêm chính mình vào danh sách, hệ thống sẽ
                    tự động thêm
                  </small>
                ),
        }}
        addNewButton={props.addNewButton}
        modelName="khaibaonckh"
        fieldName="ThanhVien"
        columns={columns?.filter((item) => item.hide !== true)}
      />
      <Modal
        destroyOnClose
        open={visibleFormThanhVien}
        onCancel={() => {
          setVisibleFormThanhVien(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormThanhVien type={props.type} listVaiTro={props?.listVaiTro} />
      </Modal>
    </>
  );
};

export default TableThanhVien;
