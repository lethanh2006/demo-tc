import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const BienSoanSach = () => {
  const {
    setRecord,
    setVisibleViewKhaiBao,
    setDanhSachThanhVien,
    setDanhSachTrangThaiNghiemThu,
    setDanhSachMinhChung,
    setDanhSachChuongSach,
    setDanhSachMucTu,
    setTypeList,
    setVisibleList,
    setDanhSachDienGiaiGioNghienCuu,
  } = useModel('khaibaonckh');

  const setDanhSach = (record: KhaiBaoNCKH.Record) => {
    setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien);
    setDanhSachMucTu(record?.khaiBaoNCKH?.mucTu);
    setDanhSachTrangThaiNghiemThu(record?.khaiBaoNCKH?.trangThaiNghiemThu?.danhSachNghiemThu ?? []);
    setDanhSachMinhChung(record?.minhChung);
    setDanhSachChuongSach(record?.khaiBaoNCKH?.chuongSach ?? []);
    setDanhSachDienGiaiGioNghienCuu(record?.dienGiai ?? []);
  };

  const onCell = (record: KhaiBaoNCKH.Record) => ({
    onClick: () => {
      setRecord(record);
      setVisibleViewKhaiBao(true);
      setDanhSach(record);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<KhaiBaoNCKH.Record>[] = [
    {
      title: 'Tên sách',
      dataIndex: ['tenSanPhamNCKH'],
      // align: 'center',
      search: 'search',
      onCell,
      render: (val, record) =>
        record?.khaiBaoNCKH?.url ? (
          <a target="_blank" href={record?.khaiBaoNCKH?.url} rel="noreferrer">
            {record?.khaiBaoNCKH?.tenSanPhamNCKH}
          </a>
        ) : (
          <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>
        ),
      width: 180,
    },
    {
      title: 'Danh sách tác giả',
      align: 'center',
      width: 100,
      // onCell,
      dataIndex: ['khaiBaoNCKH', 'danhSachThanhVien'],
      render: (val: KhaiBaoNCKH.ThanhVien[]) => (
        <Button
          onClick={() => {
            setTypeList('ThanhVien');
            setVisibleList(true);
            setDanhSachThanhVien(val);
          }}
          type="link"
        >
          {val.length} tác giả
        </Button>
      ),
    },
    {
      title: 'Loại sách',
      align: 'center',
      width: 120,
      dataIndex: ['khaiBaoNCKH', 'loaiSach'],
      onCell,
    },
    {
      title: 'Nhà xuất bản và năm xuất bản',
      align: 'center',
      // search: 'search',
      dataIndex: ['khaiBaoNCKH'],
      width: 150,
      render: (val: KhaiBaoNCKH.QuanLyKhoaHoc) => (
        <div>
          {val?.tenNhaXb ?? ''} - {moment(val?.thoiGianXuatBan)?.format('YYYY') ?? ''}
        </div>
      ),
      onCell,
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Giáo trình/Sách/Chương sách"
        columns={columns}
        mode
        titleMinhChung="Danh sách minh chứng Giáo trình/Sách/Chương sách"
        type={ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH}
        pathImport="giao-trinh-sach"
        titleImport="Import dữ liệu Giáo trình/sách/chương sách"
      />
    </>
  );
};

export default BienSoanSach;
