import TableBase from '@/components/Table';
import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotChi from './components/ModalThongKeDotChi';

const TaiChinhDotChi = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatDotChiModel,
    tatKichHoatDotChiModel,
  } = useModel('dotchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleKichHoat = (record: DotChi.Record) => kichHoatDotChiModel(record?._id, getModel);

  const handleTatKichHoat = (record: DotChi.Record) =>
    tatKichHoatDotChiModel(record?._id, getModel);

  const handleEdit = (record: DotChi.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const handleReport = (record: DotChi.Record) => {
    setRecord(record);
    setVisibleModal(true);
  };

  const columns: IColumn<DotChi.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Tên đợt chi',
      dataIndex: 'tenDot',
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Khoản chi',
      dataIndex: ['khoanChi', 'ten'],
      align: 'center',
      width: 100,
    },
    {
      title: 'Thời gian',
      align: 'center',
      width: 150,
      render: (val, rec) =>
        [
          moment(rec.thoiGianBatDau).format('DD/MM/YYYY'),
          moment(rec.thoiGianKetThuc).format('DD/MM/YYYY'),
        ].join(' - '),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 60,
      render: (val, record) => (
        <Switch
          checkedChildren="Mở"
          unCheckedChildren="Đóng"
          checked={record?.kichHoat}
          onChange={
            !record?.kichHoat
              ? () => {
                  handleKichHoat(record);
                }
              : () => {
                  handleTatKichHoat(record);
                }
          }
        />
      ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 60,
      fixed: 'right',
      render: (record: DotChi.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Thống kê">
                <Button onClick={() => handleReport(record)} shape="circle" type="primary">
                  <PieChartOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button
                  onClick={() => handleEdit(record)}
                  shape="circle"
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  onConfirm={() => deleteModel(record._id, getModel)}
                  title="Bạn có chắc chắn muốn đợt chi này?"
                >
                  <Button
                    danger
                    shape="circle"
                    disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  >
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button icon={<MenuOutlined />} type="primary" />
        </Popover>
      ),
    },
  ];

  return (
    <>
      <TableBase
        columns={columns}
        getData={getModel}
        loading={false}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="dotchi"
        title="Đợt chi"
        Form={Form}
        formType="Modal"
        widthDrawer={600}
        scroll={{ x: 500 }}
      />

      <ModalThongKeDotChi visible={visibleModal} setVisible={setVisibleModal} />
    </>
  );
};

export default TaiChinhDotChi;
