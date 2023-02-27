import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const TacPhamThanhTich = (props: { data: TacPhamThanhTich.Record[] }) => {
  const columns: IColumn<TacPhamThanhTich.Record>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      align: 'center',
      width: 70,
    },
    {
      title: 'Tên tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu TDTT',

      align: 'center',
      render: (record: TacPhamThanhTich.Record) => {
        return (
          <div>{record?.loai === 'Tác phẩm' ? record?.tenTacPham : record?.noiDungThanhTich}</div>
        );
      },
      width: 400,
    },
    {
      title: 'Cơ quan/tổ chức công nhận',
      align: 'center',
      width: 200,
      dataIndex: 'coQuanToChucCongNhan',
    },
    {
      title: 'Văn bản công nhận (số, ngày, tháng, năm)',
      align: 'center',
      // search: 'search',
      dataIndex: 'vanBanCongNhan',
      width: 150,
    },
    {
      title: 'Giải thưởng cấp Quốc gia/Quốc tế',
      dataIndex: 'capGiaiThuong',
      align: 'center',
      width: '200px',
    },
    {
      title: 'Số tác giả',
      align: 'center',
      // search: 'search',
      width: '200px',
      dataIndex: 'soTacGia',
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

export default TacPhamThanhTich;
