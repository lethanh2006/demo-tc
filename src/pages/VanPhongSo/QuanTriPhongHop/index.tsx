import TableBase from '@/components/Table';
import { VanphongsoCsvc } from '@/services/VanPhongSo/typings';
import { IColumn } from '@/utils/interfaces';
import { useModel } from 'umi';
import FormTaoPhongHop from './components/FormTaoPhongHop';
import { ECsvc } from '@/utils/constants';
import { Typography } from 'antd';

const QuanTriPhongHop = () => {
  const { loading, page, limit, condition, getPhongHopModel } = useModel('quantriphonghop');
  const columns: IColumn<VanphongsoCsvc.PhongHopRecord>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tòa nhà',
      dataIndex: ['info', 'toaNha'],
      align: 'center',
      width: 150,
    },
    {
      title: 'Tên phòng',
      dataIndex: ['info', 'tenPhong'],
      align: 'center',
      width: 150,
    },
    {
      title: 'Số phòng',
      dataIndex: ['info', 'soPhong'],
      align: 'center',
      width: 200,
    },

    {
      title: 'Số chỗ ngồi',
      dataIndex: ['info', 'soCho'],
      align: 'center',
      width: 100,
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
        getData={() => getPhongHopModel(ECsvc.PHONG)}
        loading={loading}
        dependencies={[page, limit, condition]}
        modelName="quantriphonghop"
        title="Quản trị phòng họp"
        hascreate
        formType="Drawer"
        widthDrawer="50%"
        Form={FormTaoPhongHop}
      />
    </>
  );
};

export default QuanTriPhongHop;
