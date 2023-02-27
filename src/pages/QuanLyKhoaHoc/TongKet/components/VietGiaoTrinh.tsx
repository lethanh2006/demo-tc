import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const VietGiaoTrinh = (props: { data: BienSoanSach.Record[] }) => {
  const columns: IColumn<BienSoanSach.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên sách',
      dataIndex: 'tenSach',
      align: 'center',
      search: 'search',
    },
    {
      title: 'Loại',
      dataIndex: ['loaiSach', 'tenDanhMuc'],
      align: 'center',
      width: 200,
    },
    {
      title: 'Tên tác giả, cộng tác viên',
      dataIndex: 'tenCacTacGia',
      align: 'center',
    },
    {
      title: 'Năm xuất bản',
      dataIndex: 'namXuatBan',
      align: 'center',
      width: 120,
    },
    {
      title: 'Vai trò',
      dataIndex: 'vaiTro',
      align: 'center',
      width: 150,
    },
    {
      title: 'Minh chứng',
      dataIndex: 'listURLMinhChung',
      align: 'center',
      // search: 'search',
      width: 110,
      render: (val: string[]) => (
        <>
          {val?.map((item, index) => (
            <>
              <a href={item} target="_blank" rel="noreferrer">
                Minh chứng {index + 1}
              </a>
              <br />
            </>
          ))}
        </>
      ),
    },
    {
      title: 'Chỉnh sửa gần nhất',
      dataIndex: 'updatedAt',
      align: 'center',
      width: 100,
      render: (val) => <div>{moment(val)?.format('HH:mm DD/MM/YYYY')}</div>,
    },
  ];

  return (
    <Table
      otherProps={{
        pagination: false,
        bordered: true,
        size: 'small',
      }}
      columns={columns}
      data={props?.data?.map((item, index) => ({ ...item, index: index + 1 })) ?? []}
    />
  );
};

export default VietGiaoTrinh;
