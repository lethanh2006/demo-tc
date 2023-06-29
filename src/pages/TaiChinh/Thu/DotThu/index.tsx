import TableBase from '@/components/Table';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';

const TaiChinhDotThu = () => {
  const {
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    deleteModel,
    kichHoatDotThuModel,
    tatKichHoatDotThuModel,
  } = useModel('dotthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleKichHoat = (record: DotThu.Record) => kichHoatDotThuModel(record?._id, getModel);

  const handleTatKichHoat = (record: DotThu.Record) =>
    tatKichHoatDotThuModel(record?._id, getModel);

  const handleEdit = (record: DotThu.Record) => {
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const handleReport = (record: DotThu.Record) => {
    setRecord(record);
    setVisibleModal(true);
  };

  const columns: IColumn<DotThu.Record>[] = [
    {
      title: 'Tên đợt thu',
      dataIndex: 'tenDot',
      width: 150,
      filterType: 'string',
    },
    // {
    //   title: 'Khoản thu',
    //   dataIndex: 'danhSachKhoanThu',
    //   align: 'center',
    //   render: (val: KhoanThu.Record[]) => val?.map((item) => item.ten)?.join(', '),
    //   width: 100,
    // },
    {
      title: 'Thời gian',
      width: 120,
      align: 'center',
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
      render: (record: DotThu.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Thống kê">
                <Button
                  onClick={() => handleReport(record)}
                  shape="circle"
                  icon={<PieChartOutlined />}
                />
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button
                  type="primary"
                  shape="circle"
                  onClick={() => handleEdit(record)}
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  icon={<EditOutlined />}
                />
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  onConfirm={() => deleteModel(record._id, getModel)}
                  title="Bạn có chắc chắn muốn xóa đợt thu này?"
                  placement="topLeft"
                >
                  <Button
                    danger
                    shape="circle"
                    icon={<DeleteOutlined />}
                    disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
                  />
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
        modelName="dotthu"
        title="Đợt thu"
        Form={Form}
      />

      <ModalThongKeDotThu visible={visibleModal} setVisible={setVisibleModal} />
    </>
  );
};

export default TaiChinhDotThu;
