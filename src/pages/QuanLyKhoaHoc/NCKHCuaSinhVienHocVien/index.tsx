import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const NCKHSinhVienHocVien = () => {
  const {
    setRecord,
    setVisibleViewKhaiBao,
    setDanhSachThanhVien,
    setDanhSachSanPham,
    setDanhSachMinhChung,
    setDanhSachSinhVienNCKH,
    setDanhSachGiaiThuong,
    setTypeList,
    setDanhSachDienGiaiGioNghienCuu,
    setVisibleList,
  } = useModel('khaibaonckh');

  const { getAllDonViModel, danhSach } = useModel('donvi');

  useEffect(() => {
    if (danhSach.length === 0) getAllDonViModel();
  }, []);

  const setDanhSach = (record: KhaiBaoNCKH.Record) => {
    setDanhSachSinhVienNCKH(record?.khaiBaoNCKH?.danhSachNguoiHoc ?? []);
    setDanhSachMinhChung(record?.minhChung ?? []);
    setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien ?? []);
    setDanhSachSanPham(record?.khaiBaoNCKH?.sanPhamDatDuoc ?? []);
    setDanhSachGiaiThuong(record?.khaiBaoNCKH?.giaiThuong ?? []);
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
      title: 'Tên đề tài/cuộc thi',
      dataIndex: ['tenSanPhamNCKH'],
      // align: 'center',
      search: 'search',
      width: 250,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
    },
    {
      title: 'Danh sách GVHD cùng',
      align: 'center',
      width: 100,
      dataIndex: ['khaiBaoNCKH', 'danhSachThanhVien'],
      render: (val: KhaiBaoNCKH.ThanhVien[]) => {
        return (
          <Button
            onClick={() => {
              setTypeList('ThanhVien');
              setVisibleList(true);
              setDanhSachThanhVien(val);
            }}
            type="link"
          >
            {val.length} GV
          </Button>
        );
      },
    },
    {
      title: 'Danh sách SV là thành viên chính',
      align: 'center',
      width: 100,
      dataIndex: ['khaiBaoNCKH', 'danhSachNguoiHoc'],
      render: (val: KhaiBaoNCKH.ThanhVien[]) => {
        return (
          <Button
            onClick={() => {
              setTypeList('SinhVien');
              setVisibleList(true);
              setDanhSachSinhVienNCKH(val);
            }}
            type="link"
          >
            {val.length} SV
          </Button>
        );
      },
    },
    {
      title: 'Thời gian thực hiện',
      align: 'center',
      render: (record: KhaiBaoNCKH.Record) =>
        moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('MM/YYYY') ===
        moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc).format('MM/YYYY') ? (
          <div>{moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('MM/YYYY')}</div>
        ) : (
          <div>
            {moment(record?.khaiBaoNCKH?.thoiGianThucHienBatDau).format('MM/YYYY')} đến{' '}
            {moment(record?.khaiBaoNCKH?.thoiGianThucHienKetThuc).format('MM/YYYY')}
          </div>
        ),
      width: '150px',
      onCell,
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Nghiên cứu khoa học của sinh viên/ học viên"
        // Form={Form}
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng nghiên cứu khoa học"
        type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS}
      />
    </>
  );
};

export default NCKHSinhVienHocVien;
