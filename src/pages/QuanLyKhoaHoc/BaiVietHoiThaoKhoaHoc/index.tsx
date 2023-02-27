import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const BaiVietHoiThaoKhoaHoc = () => {
  const {
    setRecord,
    setDanhSachThanhVien,
    setDanhSachMinhChung,
    setVisibleViewKhaiBao,
    getQuanLyKhoaHocModel,
    setTypeList,
    setVisibleList,
    setDanhSachDienGiaiGioNghienCuu,
  } = useModel('khaibaonckh');

  const isCaNhan = window.location.pathname.includes('canhan');

  useEffect(() => {
    getQuanLyKhoaHocModel(isCaNhan, ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN, 1, 1000);
  }, []);

  const onCell = (record: KhaiBaoNCKH.Record) => ({
    onClick: () => {
      setRecord(record);
      setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien);
      setDanhSachMinhChung(record?.minhChung ?? []);
      setDanhSachDienGiaiGioNghienCuu(record?.dienGiai ?? []);
      setVisibleViewKhaiBao(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<KhaiBaoNCKH.Record>[] = [
    {
      title: 'Tên bài báo',
      dataIndex: ['tenSanPhamNCKH'],
      // align: 'center',
      search: 'search',
      width: 180,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
    },

    {
      title: 'Tên hội thảo, Tọa đàm',
      dataIndex: ['khaiBaoNCKH', 'tenKyYeuHoiThao'],
      align: 'center',
      width: 150,
      onCell,
    },
    {
      title: 'Danh sách tác giả',
      width: 150,
      onCell,
      dataIndex: ['khaiBaoNCKH', 'danhSachThanhVien'],
      render: (val: KhaiBaoNCKH.ThanhVien[]) => (
        <div>
          {val.map((item, index) => (
            <div key={item.nguoiKhaiBao.maDinhDanh}>
              {index + 1}. {item.nguoiKhaiBao.hoVaTen}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Thời gian tổ chức',
      align: 'center',
      // search: 'search',
      width: 100,
      dataIndex: ['khaiBaoNCKH', 'thoiGianToChuc'],
      render: (val) => <div>{moment(val).format('DD/MM/YYYY')}</div>,
      onCell,
    },
    {
      title: 'Địa điểm',
      align: 'center',
      // search: 'search',
      width: 150,
      dataIndex: ['khaiBaoNCKH', 'diaDiemToChuc'],
      onCell,
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Bài viết tại Hội thảo KH"
        // Form={Form}
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng của Bài viết tại Hội thảo KH"
        type={ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC}
        pathImport="bai-bao"
        titleImport="Import dữ liệu Bài viết hội thảo KH"
      />
    </>
  );
};

export default BaiVietHoiThaoKhoaHoc;
