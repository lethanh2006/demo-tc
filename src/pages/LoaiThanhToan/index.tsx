/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import { PhamVi } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Select, Tooltip } from 'antd';
import { useEffect } from 'react';
import { useAccess, useModel } from 'umi';
import Form from './components/Form';

const LoaiThanhToan = () => {
  const access = useAccess();
  const {
    loading,
    getLoaiThanhToanModel,
    setEdit,
    setVisibleForm,
    setRecord,
    page,
    limit,
    condition,
    delLoaiThanhToanModel,
    setCondition,
    setPhamVi,
    phamVi,
    setPage,
  } = useModel('loaithanhtoan');
  const { getAllHinhThucDaoTaoModel, danhSachHinhThucDaoTao } = useModel('lophanhchinh');
  const handleEdit = (record: LoaiThanhToan.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const canCreate = useCheckAccess('loai-thanh-toan:create');
  const canUpdate = useCheckAccess('loai-thanh-toan:update');
  const canDelete = useCheckAccess('loai-thanh-toan:delete');

  useEffect(() => {
    if (access.adminVaQuanTri || access.nhanVien) {
      getAllHinhThucDaoTaoModel();
    }
  }, []);

  const columns: IColumn<LoaiThanhToan.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Loại thanh toán',
      dataIndex: 'loaiThanhToan',
      align: 'center',
      width: 200,
      search: 'search',
    },
    {
      title: 'Định kỳ',
      dataIndex: 'dinhKy',
      align: 'center',
      width: 200,
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      fixed: 'right',
      render: (record: LoaiThanhToan.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              disabled={!record?.editable || !canUpdate}
              onClick={() => handleEdit(record)}
              type="default"
              shape="circle"
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={!record?.editable || !canDelete}
              onConfirm={() => delLoaiThanhToanModel({ id: record._id })}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button disabled={!record?.editable || !canDelete} type="primary" shape="circle">
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      getData={getLoaiThanhToanModel}
      loading={loading}
      hascreate={canCreate}
      dependencies={[page, limit, condition]}
      modelName="loaithanhtoan"
      title="Loại thanh toán"
      Form={Form}
    >
      {(access.admin || access.nhanVien) && (
        <>
          <Select
            onChange={(val) => {
              setCondition({ ...condition, hinhThucDaoTaoId: undefined });
              setPhamVi(val);
              setPage(1);
            }}
            style={{ width: 170, marginRight: 8 }}
            value={phamVi}
          >
            {PhamVi.map((item) => (
              <Select.Option value={item} key={item}>
                {item}
              </Select.Option>
            ))}
          </Select>
          <Select
            disabled={phamVi === 'Tất cả'}
            allowClear
            placeholder="Lọc theo hình thức đào tạo"
            value={condition?.hinhThucDaoTaoId}
            onChange={(val: number) => {
              setCondition({ ...condition, hinhThucDaoTaoId: val });
            }}
            style={{ marginBottom: 8, width: 200, marginRight: 8 }}
          >
            {danhSachHinhThucDaoTao?.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.ten_hinh_thuc_dao_tao}
              </Select.Option>
            ))}
          </Select>
        </>
      )}
    </TableBase>
  );
};

export default LoaiThanhToan;
