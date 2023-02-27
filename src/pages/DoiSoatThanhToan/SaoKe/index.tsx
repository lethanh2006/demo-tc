import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { BankOutlined, ExportOutlined, SettingOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import FormExport from './components/FormExport';

const TableSaoKe = () => {
  const { getSaoKePageableModel, loading, page, limit, condition, setVisibleForm } =
    useModel('doisoatthanhtoan');
  const [typeExport, setTypeExport] = useState<'cong-thanh-toan' | 'sao-ke'>('cong-thanh-toan');
  const column: IColumn<DoiSoatThanhToan.IRecordSaoKe>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Mã giao dịch',
      dataIndex: 'maGiaoDich',
      width: 150,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã hồ sơ',
      dataIndex: 'maHoSo',
      width: 200,
      align: 'center',
    },
    {
      title: 'Ngày giao dịch',
      dataIndex: 'ngayGiaoDich',
      width: 200,
      align: 'center',
      render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
    },
    {
      title: 'Phát sinh có',
      dataIndex: 'phatSinhCo',
      width: 150,
      align: 'center',
      render: (val) => currencyFormat(val),
    },
    {
      title: 'Phát sinh nợ',
      dataIndex: 'phatSinhNo',
      width: 150,
      align: 'center',
      render: (val) => currencyFormat(val),
    },
    {
      title: 'Cổng thanh toán',
      dataIndex: ['daCoTrenCong'],
      align: 'center',
      width: 150,
      render: (val) => (
        <Tag color={val ? 'green' : 'red'}>{val ? 'Đã ghi nhận' : 'Chưa ghi nhận'}</Tag>
      ),
      search: 'filter',
    },
    {
      title: 'BIDV',
      dataIndex: ['daLogBIDV'],
      align: 'center',
      width: 150,
      render: (val) => (
        <Tag color={val ? 'green' : 'red'}>{val ? 'Đã ghi nhận' : 'Chưa ghi nhận'}</Tag>
      ),
      search: 'filter',
    },
  ];

  const handleClickExport = (val: any) => {
    setTypeExport(val.key);
    setVisibleForm(true);
  };

  return (
    <TableBase
      title="Thanh toán theo sao kê"
      modelName="doisoatthanhtoan"
      columns={column}
      dataState="danhSachSaoKe"
      dependencies={[page, limit, condition]}
      loading={loading}
      Form={() => <FormExport type={typeExport} />}
      getData={getSaoKePageableModel}
    >
      <Dropdown
        overlay={
          <Menu
            items={[
              {
                label: 'Đã ghi nhận trên cổng - chưa sao kê BIDV',
                icon: <SettingOutlined />,
                key: 'cong-thanh-toan',
                onClick: handleClickExport,
              },
              {
                label: 'Đã sao kê BIDV - chưa ghi nhận trên cổng',
                icon: <BankOutlined />,
                key: 'sao-ke',
                onClick: handleClickExport,
              },
            ]}
          />
        }
      >
        <Button loading={loading} type="primary" icon={<ExportOutlined />}>
          Xuất thống kê
        </Button>
      </Dropdown>
    </TableBase>
  );
};

export default TableSaoKe;
