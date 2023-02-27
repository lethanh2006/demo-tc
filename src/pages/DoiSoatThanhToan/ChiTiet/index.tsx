import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { FilterOutlined } from '@ant-design/icons';
import { Button, DatePicker } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
const { RangePicker } = DatePicker;
const dateFormat = 'DD/MM/YYYY';

const ChiTietThanhToan = () => {
  const { page, limit, loading, setPage, getListGiaoDichModel } = useModel('doisoatthanhtoan');
  const [payload, setPayload] = useState<{ start: string; end: string }>();
  const [dates, setDates] = useState<any>([
    moment().add(-2, 'days').startOf('day'),
    moment().startOf('day'),
  ]);

  const onFilter = () => {
    setPayload({ start: dates[0], end: dates[1] });
    setPage(1);
  };

  useEffect(() => {
    onFilter();
  }, []);

  const columns: IColumn<DoiSoatThanhToan.IRecordGiaoDich>[] = [
    {
      dataIndex: 'index',
      title: 'STT',
      width: 60,
      align: 'center',
    },
    {
      dataIndex: 'ngayGiaoDich',
      title: 'Ngày giao dịch',
      width: 80,
      align: 'center',
      render: (text) => text.replace(/(\d)(?=(\d\d)+(?!\d))/g, '$1/'),
    },
    {
      dataIndex: 'gioGiaoDich',
      title: 'Giờ giao dịch',
      width: 80,
      align: 'center',
      render: (text) => text.replace(/(\d)(?=(\d\d)+(?!\d))/g, '$1:'),
    },
    {
      dataIndex: 'maHoSo',
      title: 'Mã hồ sơ',
      width: 100,
      align: 'center',
    },
    // {
    //   dataIndex: 'noCo',
    //   title: 'Tài khoản nợ',
    //   width: 60,
    //   align: 'center',
    // },
    {
      dataIndex: 'soTien',
      title: 'Số tiền',
      width: 80,
      align: 'center',
      render: (text) => (text + '').replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1.'),
    },
    {
      dataIndex: 'loaiTien',
      title: 'Loại tiền',
      width: 60,
      align: 'center',
    },
  ];

  return (
    <>
      <TableBase
        modelName="doisoatthanhtoan"
        getData={getListGiaoDichModel}
        columns={columns}
        loading={loading}
        dependencies={[page, limit, payload]}
        params={payload}
        title="Thanh toán theo giờ"
        scroll={{ x: 700 }}
      >
        <RangePicker
          format={dateFormat}
          onChange={(values) => setDates(values)}
          style={{ width: 240, marginRight: 8 }}
          defaultValue={[moment().add(-2, 'days').startOf('day'), moment().startOf('day')]}
        />

        <Button type="primary" icon={<FilterOutlined />} onClick={onFilter}>
          Lọc
        </Button>
      </TableBase>
    </>
  );
};

export default ChiTietThanhToan;
