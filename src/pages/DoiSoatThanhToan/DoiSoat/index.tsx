import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const TableDoiSoat = () => {
  const { getDuLieuNenPageableModel, loading, page, limit, condition } =
    useModel('doisoatthanhtoan');

  const column: IColumn<DoiSoatThanhToan.IRecordSaoKe>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ và tên',
      dataIndex: 'hoTen',
      width: 150,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Số CCCD',
      dataIndex: 'soCCCD',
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
      title: 'Số lượng NV hợp lệ',
      dataIndex: 'soLuongNguyenVongHopLe',
      width: 150,
      align: 'center',
    },
    {
      title: 'Số tiền phải đóng',
      dataIndex: 'soTienPhaiDong',
      width: 150,
      align: 'center',
      render: (val) => currencyFormat(val),
    },
    {
      title: 'Số tiền đã đóng',
      dataIndex: 'soTienDaDong',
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
    {
      title: 'Sao kê',
      dataIndex: ['daSaoKe'],
      align: 'center',
      width: 150,
      render: (val) => <Tag color={val ? 'green' : 'red'}>{val ? 'Đã sao kê' : 'Chưa sao kê'}</Tag>,
      search: 'filter',
    },
  ];

  return (
    <TableBase
      otherProps={{ scroll: { x: 1300 } }}
      title="Đối soát thanh toán"
      modelName="doisoatthanhtoan"
      columns={column}
      dataState="danhSachDuLieuNen"
      dependencies={[page, limit, condition]}
      loading={loading}
      getData={getDuLieuNenPageableModel}
    />
  );
};

export default TableDoiSoat;
