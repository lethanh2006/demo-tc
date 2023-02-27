import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc, ELoaiHinhDeTaiNhiemVu } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const DeTaiNhiemVu = () => {
  const {
    setRecord,
    setDanhSachThanhVien,
    setVisibleViewKhaiBao,
    setDanhSachTrangThaiNghiemThu,
    setDanhSachDonViPhoiHop,
    setDanhSachMinhChung,
    setDanhSachSanPham,
    setDanhSachGiaiThuong,
    setDanhSachDienGiaiGioNghienCuu,
    setDanhSachSinhVienNCKH,
  } = useModel('khaibaonckh');

  const { recordLyLich } = useModel('lylichkhoahoc');

  const { initialState } = useModel('@@initialState');

  const setDanhSach = (record: KhaiBaoNCKH.Record) => {
    setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien);
    setDanhSachTrangThaiNghiemThu(record?.khaiBaoNCKH?.trangThaiNghiemThu?.danhSachNghiemThu ?? []);
    setDanhSachDonViPhoiHop(record?.khaiBaoNCKH?.danhSachDonViPhoiHop ?? []);
    setDanhSachMinhChung(record?.minhChung);
    setDanhSachSanPham(record?.khaiBaoNCKH?.sanPhamDatDuoc ?? []);
    setDanhSachGiaiThuong(record?.khaiBaoNCKH?.giaiThuong ?? []);
    setDanhSachDienGiaiGioNghienCuu(record?.dienGiai ?? []);
    setDanhSachSinhVienNCKH(record?.khaiBaoNCKH?.danhSachNguoiHoc ?? []);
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
      title: 'Tên đề tài/nhiệm vụ',
      dataIndex: ['tenSanPhamNCKH'],
      search: 'search',
      width: 200,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
    },
    {
      title: 'Loại hình',
      dataIndex: 'loaiHinh',
      search: 'filterString',
      notRegex: true,
      width: 120,
      align: 'center',
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.loaiHinh}</div>;
      },
    },
    {
      title: 'Mã số',
      align: 'center',
      dataIndex: ['maSo'],
      search: 'search',
      width: 100,
      onCell,
      render: (val, record) =>
        record?.khaiBaoNCKH?.loaiHinh === ELoaiHinhDeTaiNhiemVu.BCCD ? '' : record.khaiBaoNCKH.maSo,
    },
    {
      title: 'Cấp quản lý',
      align: 'center',
      width: 120,
      onCell,
      dataIndex: 'capQuanLy',
      search: 'filterString',
      notRegex: true,
      render: (val, record) =>
        record?.khaiBaoNCKH?.loaiHinh === ELoaiHinhDeTaiNhiemVu.BCCD
          ? ''
          : record.khaiBaoNCKH.capQuanLy,
    },
    {
      title: 'Vai trò',
      align: 'center',
      width: 120,
      dataIndex: ['khaiBaoNCKH', 'danhSachThanhVien'],
      render: (val: KhaiBaoNCKH.ThanhVien[]) => {
        return val?.find((item) =>
          recordLyLich?._id
            ? item.nguoiKhaiBao.maDinhDanh === recordLyLich.maDinhDanh
            : item.nguoiKhaiBao.maDinhDanh === initialState?.currentUser?.ma_dinh_danh,
        )?.vaiTroKhcn;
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
      width: 100,
      onCell,
    },
    {
      title: 'Thời gian nghiệm thu (Tháng, năm)/Kết quả',
      align: 'center',
      width: 120,
      dataIndex: ['khaiBaoNCKH', 'trangThaiNghiemThu'],
      render: (val: KhaiBaoNCKH.TrangThaiNghiemThu) => {
        return val?.isNghiemThu ? (
          <>
            {val?.danhSachNghiemThu?.map((item, index) => (
              <div key={item.index}>
                {`${moment(item.thoiGian).format('MM/YYYY')}/`}
                cấp {item?.capNghiemThu}/{item?.ketQuaNghiemThu}
              </div>
            ))}
          </>
        ) : (
          'Chưa nghiệm thu'
        );
      },
      onCell,
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        mode
        titleTable="Đề tài/Nhiệm vụ KHCN"
        columns={columns}
        titleMinhChung="Danh sách minh chứng của NVKH&CN"
        type={ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN}
        pathImport="de-tai"
        titleImport="Import dữ liệu Đề tài/Nhiệm vụ KHCN"
        // linkImport="https://apiftu.aisenote.com/documents/fileUpload-1650093537364-importdetai.xlsx"
      />
    </>
  );
};

export default DeTaiNhiemVu;
