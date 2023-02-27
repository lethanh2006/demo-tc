import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const BaiBaoKhoaHoc = () => {
  const {
    setRecord,
    setDanhSachThanhVien,
    setDanhSachMinhChung,
    setVisibleViewKhaiBao,
    getQuanLyKhoaHocModel,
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
      search: 'search',
      width: 180,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
    },
    {
      title: 'Tên tạp chí',
      dataIndex: ['khaiBaoNCKH', 'tenTapChi'],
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
      title: 'Tập, kỳ',
      align: 'center',
      width: 80,
      onCell,
      render: (record: KhaiBaoNCKH.Record) => (
        <div style={{ flex: 'auto', width: 100, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {[record?.khaiBaoNCKH?.tap, record?.khaiBaoNCKH?.so]
            ?.filter((item) => item !== undefined && item !== null && item !== '')
            ?.join(', ')}
        </div>
      ),
    },
    {
      title: 'Thời gian xuất bản',
      align: 'center',
      width: 80,
      dataIndex: ['khaiBaoNCKH'],
      render: (val: KhaiBaoNCKH.QuanLyKhoaHoc) => (
        <div>{val.giayChapNhanDang ? '' : moment(val?.thoiGianXuatBan).format('MM/YYYY')}</div>
      ),
      onCell,
    },
    {
      title: 'Thời gian/số báo dự kiến đăng',
      align: 'center',
      width: 150,
      dataIndex: ['khaiBaoNCKH'],
      render: (val: KhaiBaoNCKH.QuanLyKhoaHoc) => (
        <div>
          {[val?.namChapNhanDang, val?.namCnd]
            .filter((item) => item !== '' && item !== null && item !== undefined)
            .join(' năm ')}
        </div>
      ),
      onCell,
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Bài báo tạp chí khoa học"
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng của Bài báo khoa học"
        type={ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC}
        pathImport="bai-bao"
        titleImport="Import dữ liệu Bài báo khoa học"
        linkImport=""
      />
    </>
  );
};

export default BaiBaoKhoaHoc;
