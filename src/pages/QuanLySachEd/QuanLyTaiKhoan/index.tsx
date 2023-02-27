import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const index = () => {
  const { getTaiKhoanEdPageableModel, page, limit, condition, loading } = useModel('taikhoaned');
  const columns: IColumn<TaiKhoanEd.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      width: 200,
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'maSinhVien',
      align: 'center',
    },
    {
      title: 'Loại tài khoản',
      dataIndex: 'loaiTaiKhoan',
      align: 'center',
      render: (val) => (
        <p>{val == '6Thang' ? '6 Tháng' : val == '12Thang' ? '12 Tháng' : 'Không có'}</p>
      ),
    },
    {
      title: 'Hình thức đào tạo',
      dataIndex: 'hinhThucDaoTaoId',
      align: 'center',
      render: (val) => (
        <p>
          {val === 5
            ? 'Bồi dưỡng ngắn hạn'
            : val === 6
            ? 'Vừa học vừa làm'
            : val === 7
            ? 'Đại học từ xa'
            : 'Đại học chính quy'}
        </p>
      ),
    },
    {
      title: 'Ngày xuất',
      dataIndex: 'ngayXuat',
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },
    {
      title: 'Ngày hết hạn',
      dataIndex: 'ngayHetHan',
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      render: (val) => (
        <>{val === 'CON_HAN' ? <Tag color="green">Còn hạn</Tag> : <Tag color="red">Hết hạn</Tag>}</>
      ),
    },
  ];

  return (
    <div>
      <TableBase
        title="Quản lý tài khoản sách ED"
        columns={columns}
        getData={getTaiKhoanEdPageableModel}
        dependencies={[page, limit, condition]}
        modelName="taikhoaned"
        loading={loading}
        hascreate={false}
      />
    </div>
  );
};

export default index;
