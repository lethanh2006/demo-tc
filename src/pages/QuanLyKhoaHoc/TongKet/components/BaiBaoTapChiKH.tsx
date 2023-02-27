import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const BaiBaoTapChiKH = (props: { data: BaiBaoKhoaHoc.Record[] }) => {
  const columns: IColumn<BaiBaoKhoaHoc.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 70,
    },
    {
      title: 'Tên bài báo',
      dataIndex: 'tenBaiBao',
      // align: 'center',
      search: 'search',
      render: (val, record) =>
        record?.linkBaiBao ? (
          <a href={record?.linkBaiBao} target="_blank" rel="noreferrer">
            {val}
          </a>
        ) : (
          <div>{val}</div>
        ),
      width: 200,
    },
    {
      title: 'Tác giả',
      dataIndex: 'tenTacGia',
      align: 'center',
      width: 120,
      render: (val, record: BaiBaoKhoaHoc.Record) => (
        <div>
          {record?.soTacGia} tác giả ({val})
        </div>
      ),
    },
    {
      title: 'Người chủ trì',
      dataIndex: 'nguoiChuTri',
      align: 'center',
    },
    {
      title: 'Tên tạp chí',
      dataIndex: 'tenTapChi',
      align: 'center',
      render: (val, record) => (
        <div>
          {val}
          {record?.nxbDvChuQuan ? `, ${record?.nxbDvChuQuan}` : ''}
          {record?.so ? `, Số ${record?.so}` : ''}
          {record?.tap ? `, Tập ${record?.tap}` : ''}
          {record?.trang ? `, Trang ${record?.trang}` : ''}
        </div>
      ),
    },
    {
      title: 'Phân loại',
      align: 'center',
      children: [
        {
          title: 'Quốc tế',
          align: 'center',
          dataIndex: 'phanLoai',
          render: (val: string, record: { tapChiThuocLoai: { tenDanhMuc: string } }) =>
            val === 'Quốc tế' ? (
              <div>
                x{' '}
                {record?.tapChiThuocLoai?.tenDanhMuc
                  ? `(${record?.tapChiThuocLoai?.tenDanhMuc})`
                  : ''}
              </div>
            ) : (
              <div />
            ),
        },
        {
          title: 'Có phản biện',
          align: 'center',
          width: 80,
          dataIndex: 'isPhanBien',
          render: (val: boolean) => (val ? <div>x</div> : <div />),
        },
        {
          title: 'Không phản biện',
          align: 'center',
          width: 80,
          dataIndex: 'isPhanBien',
          render: (val: boolean) => (!val ? <div>x</div> : <div />),
        },
        {
          title: 'Được tính điểm theo quy định của HĐCDGSNN',
          align: 'center',
          width: 100,
          dataIndex: 'isTinhDiemTheoQuyDinhHDCDGSNN',
          render: (val: boolean) => (val ? <div>x</div> : <div />),
        },
      ],
    },
    {
      title: 'Tương ứng với đề tài NCKH',
      align: 'center',
      dataIndex: 'tuongUngDeTaiNCKH',
    },
    {
      title: 'Năm xuất bản',
      align: 'center',
      dataIndex: 'namXb',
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
        bordered: true,
        pagination: false,
        size: 'small',
      }}
      columns={columns}
      data={props?.data?.map((item, index) => ({ ...item, index: index + 1 })) ?? []}
    />
  );
};

export default BaiBaoTapChiKH;
