import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';
import { useModel } from 'umi';

const TableLichSuChinhSua = () => {
  const { record } = useModel('khaibaonckh');
  const isCaNhan = window.location.pathname.includes('canhan');
  const { page, limit, loading, getLichSuChinhSuaPageableModel } = useModel('lichsuchinhsua');
  const getData = () => {
    if (record?._id) getLichSuChinhSuaPageableModel(record._id, isCaNhan);
  };

  const columns: IColumn<LichSuChinhSua.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      width: 200,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanh',
      width: 200,
      align: 'center',
    },
    {
      title: 'Thao tác',
      dataIndex: 'type',
      width: 150,
      align: 'center',
    },
    {
      title: 'Ghi chú',
      dataIndex: 'yeuCau',
      width: 250,
    },
    {
      title: 'Thời gian thực hiện',
      dataIndex: 'ngayThucHien',
      width: 150,
      align: 'center',
      render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
    },
  ];

  return (
    <TableBase
      otherProps={{ size: 'small' }}
      hideCard
      getData={getData}
      columns={columns}
      modelName="lichsuchinhsua"
      dependencies={[page, limit, record?._id]}
      loading={loading}
    />
  );
};

export default TableLichSuChinhSua;
