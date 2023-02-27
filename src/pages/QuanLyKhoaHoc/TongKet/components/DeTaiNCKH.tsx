import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';

const DeTaiNCKH = (props: { data: NhiemVuKHCN.Record[] }) => {
  const columns: IColumn<NhiemVuKHCN.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên Đề tài/Chuyên đề',
      dataIndex: 'tenNhiemVuKHCN',
      align: 'center',
      search: 'search',
    },
    {
      title: 'Mã số',
      dataIndex: 'maSo',
      align: 'center',
      width: 100,
    },
    {
      title: 'Số lượng CTV',
      dataIndex: 'soLuongCongTacVien',
      align: 'center',
      width: 100,
    },
    {
      title: 'Thời gian thực hiện',
      align: 'center',
      render: (record: NhiemVuKHCN.Record) =>
        moment(record?.thoiGianThucHienBatDau).format('YYYY') ===
        moment(record?.thoiGianThucHienKetThuc).format('YYYY') ? (
          <div>{moment(record?.thoiGianThucHienBatDau).format('YYYY')}</div>
        ) : (
          <div>
            {moment(record?.thoiGianThucHienBatDau).format('YYYY')} đến{' '}
            {moment(record?.thoiGianThucHienKetThuc).format('YYYY')}
          </div>
        ),
      width: '100px',
    },
    {
      title: 'Loại hình',
      dataIndex: ['loaiHinh'],
      align: 'center',
    },
    {
      title: 'Cấp quản lý',
      dataIndex: ['capQuanLy', 'tenDanhMuc'],
      align: 'center',
    },
    {
      title: 'Vai trò',
      dataIndex: 'vaiTro',
      align: 'center',
      width: 150,
      render: (val, record) =>
        record?.loaiHinh === 'Đề tài sinh viên' ? (
          <div>{record?.isGiangVienHuongDan ? 'GVHD' : ''}</div>
        ) : (
          <div>{val}</div>
        ),
    },
    {
      title: 'Kết quả nghiệm thu',
      dataIndex: 'ketQuaNghiemThu',
      align: 'center',
      width: 150,
      render: (val, record) => (
        <div>{record?.trangThai === 'Đang thực hiện' ? 'Chưa nghiệm thu' : val}</div>
      ),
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

export default DeTaiNCKH;
