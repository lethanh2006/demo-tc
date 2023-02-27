import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import type { IColumn } from '@/utils/interfaces';
import { Table } from 'antd';
import { useModel } from 'umi';

const TableDeTaiTrung = () => {
  const { danhSachDeTaiElasticSearch } = useModel('detaikhcn');

  const columns: IColumn<DeTaiKHCN.DeTaiElasticSearch>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên đề tài',
      dataIndex: 'ten',
      align: 'center',
      width: 200,
    },
    {
      title: 'Nội dung đề tài',
      dataIndex: 'noiDung',
      align: 'center',
      width: 300,
      render: (val) => <div dangerouslySetInnerHTML={{ __html: val }} />,
    },
  ];

  return (
    <Table
      dataSource={danhSachDeTaiElasticSearch.map((item, index) => ({ ...item, index: index + 1 }))}
      columns={columns}
    />
  );
};

export default TableDeTaiTrung;
