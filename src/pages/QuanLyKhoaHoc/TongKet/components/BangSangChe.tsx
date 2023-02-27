import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const BangSangChe = (props: { data: BangSangChe.Record[] }) => {
  const columns: IColumn<BangSangChe.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 70,
    },
    {
      title: 'Tên bằng độc quyền sáng chế, giải pháp hữu ích',
      dataIndex: 'tenBangDocQuyenGiaiPhap',
      align: 'center',
      // search: 'search',
      width: 400,
    },
    {
      title: 'Tên cơ quan cấp',
      align: 'center',
      width: 200,
      dataIndex: 'tenCoQuanCap',
    },
    {
      title: 'Ngày tháng năm cấp',
      align: 'center',
      // search: 'search',
      dataIndex: 'ngayCap',
      render: (val) => <div>{val ? moment(val).format('DD/MM/YYYY') : ''}</div>,
      width: 150,
    },
    {
      title: 'Tác giả chính/đồng tác giả',
      dataIndex: 'tacGiaChinh',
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

export default BangSangChe;
