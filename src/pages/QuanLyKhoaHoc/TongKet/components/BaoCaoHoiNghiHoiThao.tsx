import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const BaoCaoHoiNghiHoiThao = (props: { data: BaiBaoKhoaHoc.Record[] }) => {
  const columns: IColumn<BaiBaoKhoaHoc.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 70,
    },
    {
      title: 'Tên báo cáo',
      dataIndex: 'tenBaiBao',
      align: 'center',
      search: 'search',
      render: (val, record) =>
        record?.linkBaiBao ? (
          <a href={record?.linkBaiBao} target="_blank" rel="noreferrer">
            {val}
          </a>
        ) : (
          <div>{val}</div>
        ),
      width: 140,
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
      title: 'Tên hội nghị, hội thảo',
      dataIndex: 'tenHoiNghi',
      align: 'center',
      render: (val, record) => (
        <div>
          {val}
          {record?.thoiGianDienRa ? `, ${moment(record?.thoiGianDienRa).format('DD/MM/YYYY')}` : ''}
          {record?.diaDiemDienRa ? `, ${record?.diaDiemDienRa}` : ''}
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
          render: (val: string) => (val === 'Quốc tế' ? <div>x</div> : <div />),
        },
        {
          title: 'Có phản biện',
          align: 'center',
          width: 60,
          dataIndex: 'isPhanBien',
          render: (val: boolean) => (val ? <div>x</div> : <div />),
        },
        {
          title: 'Không phản biện',
          align: 'center',
          width: 60,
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
        {
          title: 'Báo cáo tại HN, HT',
          align: 'center',
          width: 80,
          dataIndex: 'isBaoCaoTaiHNHT',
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
      title: 'Năm công bố',
      align: 'center',
      dataIndex: 'thoiGianDienRa',
      render: (val) => <div>{moment(val)?.format('YYYY')}</div>,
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

export default BaoCaoHoiNghiHoiThao;
