/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { BieuMau } from '@/services/BieuMau/typings';
import { ELoaiBieuMau } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Select, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import FormViewDetail from './components/FormViewDetail';
import ThongKe from './components/ThongKe';

const BieuMauV2 = () => {
  const {
    getBieuMauAdminModel,
    delBieuMauModel,
    loading,
    page,
    limit,
    setEdit,
    setRecord,
    setVisibleForm,
    condition,
    edit,
    getBieuMauThongKeModel,
    setDanhSach,
    setCondition,
  } = useModel('bieumau');

  const [form, setForm] = useState<string>('edit');

  useEffect(() => {
    return () => {
      setDanhSach([]);
    };
  }, []);

  const handleEdit = (record: BieuMau.Record) => {
    console.log('record', record);
    setForm('edit');
    setEdit(true);
    setRecord(record);
    setVisibleForm(true);
  };

  const onCell = (record: BieuMau.Record) => ({
    onClick: () => {
      setForm('view');
      setVisibleForm(true);
      setEdit(true);
      setRecord(record);
      getBieuMauThongKeModel(record._id);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<BieuMau.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      render: (val) => `${val}`,
      onCell,
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      align: 'left',
      search: 'search',
      width: 200,
      onCell,
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      align: 'left',
      width: 200,
      onCell,
    },
    // {
    //   title: 'Thời gian bắt đầu',
    //   dataIndex: 'thoiGianBatDau',
    //   align: 'center',
    //   render: (val) => <div>{val ? moment(val).format('HH:mm DD/MM/YYYY') : ''}</div>,
    //   width: 120,
    //   onCell,
    // },
    // {
    //   title: 'Thời gian kết thúc',
    //   dataIndex: 'thoiGianKetThuc',
    //   align: 'center',
    //   render: (val) => <div>{val ? moment(val).format('HH:mm DD/MM/YYYY') : ''}</div>,
    //   width: 120,
    //   onCell,
    // },

    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      render: (record: BieuMau.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(record)} type="default" shape="circle">
                  <EditOutlined />
                </Button>
              </Tooltip>

              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  onConfirm={() => delBieuMauModel({ id: record._id })}
                  title="Bạn có chắc chắn muốn xóa khảo sát này"
                >
                  <Button type="primary" shape="circle">
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="primary" icon={<EditOutlined />} />
        </Popover>
      ),
    },
  ];
  let formTable = Form;
  if (form === 'view' && edit) formTable = FormViewDetail;
  else if (form === 'statistic' && edit) formTable = ThongKe;
  return (
    <TableBase
      columns={columns}
      getData={getBieuMauAdminModel}
      loading={loading}
      dependencies={[page, limit, condition]}
      modelName="bieumau"
      title="Quản lý biểu mẫu"
      hascreate
      formType="Drawer"
      widthDrawer="60%"
      Form={formTable}
    >
      <Select
        allowClear
        onChange={(val) => setCondition({ ...condition, loai: val })}
        showSearch
        style={{ width: 250, marginRight: 8 }}
        placeholder="Chọn loại biểu mẫu"
        options={[ELoaiBieuMau.KHAO_SAT, ELoaiBieuMau.TRAC_NGHIEM].map((item) => ({
          value: item,
          label: item,
        }))}
      />
    </TableBase>
  );
};

export default BieuMauV2;
