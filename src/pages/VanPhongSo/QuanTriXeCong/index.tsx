import TableBase from '@/components/Table';
import { VanphongsoCsvc } from '@/services/VanPhongSo/typings';
import { IColumn } from '@/utils/interfaces';
import { useModel } from 'umi';
import FormTaoXeCong from './components/FormTaoXeCong';
import { ECsvc, ELoaiXeCong } from '@/utils/constants';
import { Typography } from 'antd';

const QuanTriXe = () => {
  const { loading, getXeCongModel, page, limit, condition } = useModel('quantrixecong');
  const columns: IColumn<VanphongsoCsvc.XeRecord>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên xe',
      dataIndex: ['info', 'tenXe'],
      align: 'center',
      width: 150,
    },
    {
      title: 'Biển số xe',
      dataIndex: ['info', 'bienSoXe'],
      align: 'center',
      width: 200,
    },
    {
      title: 'Loại xe',
      dataIndex: ['info', 'loaiXe'],
      align: 'center',
      width: 200,
    },
    {
      title: 'Ghi chú',
      dataIndex: ['info', 'ghiChu'],
      align: 'center',
      width: 200,
      render: (val) => (
        <Typography.Paragraph
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val}
        </Typography.Paragraph>
      ),
    },
  ];
  return (
    <>
      <TableBase
        columns={columns}
        getData={() => getXeCongModel(ECsvc.XE)}
        loading={loading}
        dependencies={[page, limit, condition]}
        modelName="quantrixecong"
        title="Quản trị xe công"
        hascreate
        formType="Drawer"
        widthDrawer="50%"
        Form={FormTaoXeCong}
      />
    </>
  );
};

export default QuanTriXe;
