import TableBase from '@/components/Table';
import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotChi from './components/ModalThongKeDotChi';
import SelectKhoanChi from '../KhoanChi/components/SelectKhoanChi';

const TaiChinhDotChi = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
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
      title: 'Tên đợt chi',
      dataIndex: 'tenDot',
      width: 150,
      filterType: 'string',
    },
    {
      title: 'Khoản chi',
      dataIndex: 'khoanChiId',
      width: 100,
      render: (val, rec) => rec.khoanChi?.ten,
      filterType: 'customselect',
      filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple />,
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
          checked={record?.kichHoat}
          size="small"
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
                <Button onClick={() => handleReport(record)} shape={'circle'}>
                  <PieChartOutlined />
                </Button>
              </Tooltip>
              <Divider type={'vertical'}/>
              <Tooltip title="Chỉnh sửa">
                <Button
                  type={'primary'}
                  shape={'circle'}
                  onClick={() => handleEdit(record)}
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type={'vertical'}/>
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  onConfirm={() => deleteModel(record._id, getModel)}
                  title="Bạn có chắc chắn muốn xóa đợt chi này?"
                  placement="topLeft"
                >
                  <Button
                    shape={'circle'}
                    danger
                    disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  >
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button icon={<MenuOutlined />} type="link" />
        </Popover>
      ),
    },
  ];

  return (
    <>
      <TableBase
        columns={columns}
        dependencies={[page, limit]}
        modelName="dotchi"
        title="Đợt chi"
        Form={Form}
        widthDrawer={600}
      />

      <ModalThongKeDotChi visible={visibleModal} setVisible={setVisibleModal} />
    </>
  );
};

export default TaiChinhDotChi;
