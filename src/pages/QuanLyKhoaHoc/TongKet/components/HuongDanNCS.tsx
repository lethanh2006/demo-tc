import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const HuongDanNCS = (props: { data: HuongDanNghienCuuSinh.Record[] }) => {
  const columns: IColumn<HuongDanNghienCuuSinh.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 70,
    },
    {
      title: 'Họ tên NCS hoặc HVCH/CK2/BSNT',
      dataIndex: 'hoVaTen',
      align: 'center',
      // search: 'search',
      width: 150,
    },
    {
      title: 'Đối tượng',
      align: 'center',
      children: [
        {
          title: 'NCS',
          dataIndex: 'doiTuong',
          align: 'center',
          search: 'search',
          width: '80px',
          render: (val: string) => (val === 'Nghiên cứu sinh' ? 'x' : ''),
        },
        {
          title: 'HVCH/CK2/ BSNT',
          dataIndex: 'doiTuong',
          align: 'center',
          search: 'search',
          width: '85px',
          render: (val: string) => (val === 'Học viên cao học' ? 'x' : ''),
        },
      ],
    },
    {
      title: 'Trách nhiệm hướng dẫn',
      align: 'center',
      // search: 'search',
      children: [
        {
          title: 'Chính',
          dataIndex: 'trachNghiemHD',
          align: 'center',
          search: 'search',
          width: 80,
          render: (val: string) => (val === 'Chính' ? 'x' : ''),
        },
        {
          title: 'Phụ',
          dataIndex: 'trachNghiemHD',
          align: 'center',
          search: 'search',
          width: 80,
          render: (val: string) => (val === 'Phụ' ? 'x' : ''),
        },
      ],
    },
    {
      title: 'Thời gian hướng dẫn',

      align: 'center',
      render: (record) =>
        record?.thoiGianHuongDanBatDau && record?.thoiGianHuongDanKetThuc ? (
          <div>
            {moment(record?.thoiGianHuongDanBatDau).format('MM/YYYY')} đến{' '}
            {moment(record?.thoiGianHuongDanKetThuc).format('MM/YYYY')}
          </div>
        ) : (
          <div />
        ),
      width: '150px',
    },

    {
      title: <p style={{ textAlign: 'center' }}>Cơ sở đào tạo</p>,
      align: 'center',
      // search: 'search',
      width: '200px',
      dataIndex: 'coSoDaoTao',
      render: (val: string) => <p style={{ textAlign: 'center' }}>{val}</p>,
    },
    {
      title: 'Ngày, tháng, năm được cấp bằng/có quyết định cấp bằng',
      dataIndex: 'namDuocCapBang',
      align: 'center',
      render: (val: number, record) =>
        record?.trangThai === 'Đang hướng dẫn' ? <div /> : <div>{val}</div>,
      width: 200,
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

export default HuongDanNCS;
