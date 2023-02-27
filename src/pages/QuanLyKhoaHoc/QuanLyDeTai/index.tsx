import { Card, Select, Table } from 'antd';
import { history, useModel } from 'umi';

const QuanLyDeTai = () => {
  const { year, setYear } = useModel('kehoachnamtoi');
  const onCell = (record: { path: string; noiDung: string; trangThai: string }) => ({
    onClick: () => {
      history.push({
        pathname: record.path,
        query: {
          year: year.toString(),
        },
      });
    },
    style: { cursor: 'pointer' },
  });
  const arrNam: number[] = [];
  for (let i = 2010; i <= new Date().getFullYear() + 1; i += 1) {
    arrNam.push(i);
  }
  return (
    <Card title="Quản lý đề tài">
      <Select
        value={year}
        onChange={(val: number) => setYear(val)}
        showSearch
        style={{ width: 130, marginBottom: 8 }}
      >
        {arrNam.map((item) => (
          <Select.Option value={item}>Năm {item}</Select.Option>
        ))}
      </Select>
      <Table
        pagination={false}
        columns={[
          {
            title: 'STT',
            dataIndex: 'index',
            align: 'center',
            width: 200,
            onCell,
          },
          {
            title: 'Nội dung',
            dataIndex: 'noiDung',
            align: 'left',
            onCell,
          },
          // {
          //   title: 'Trạng thái',
          //   dataIndex: 'trangThai',
          //   align: 'center',
          //   width: 200,
          //   onCell,
          // },
        ]}
        dataSource={[
          {
            path: '/phongqlkh/quanlydetai/kehoachnamtoi',
            noiDung: 'Kế hoạch KHCN',
            trangThai: '',
          },
          {
            path: '/phongqlkh/quanlydetai/dangkydetai',
            noiDung: 'Đăng ký đề tài',
            trangThai: '',
          },
          {
            path: '/phongqlkh/quanlydetai/hoidongpheduyet',
            noiDung: 'Hội đồng phê duyệt',
            trangThai: '',
          },
          {
            path: '/phongqlkh/quanlydetai/giaonhiemvu',
            noiDung: 'Giao nhiệm vụ cho các đơn vị',
            trangThai: '',
          },
        ]?.map((item, index) => ({ ...item, index: index + 1 }))}
      />
    </Card>
  );
};

export default QuanLyDeTai;
