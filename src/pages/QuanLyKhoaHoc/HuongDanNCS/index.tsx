import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { EDoiTuongHuongDanNCS, ELoaiCongTrinhKhoaHoc, EVaiTroKHCN } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const HuongDanNCS = () => {
  const {
    setRecord,
    setDanhSachMinhChung,
    setVisibleViewKhaiBao,
    setDanhSachDienGiaiGioNghienCuu,
    setDanhSachThanhVien,
    setTypeList,
    setVisibleList,
  } = useModel('khaibaonckh');
  const { initialState } = useModel('@@initialState');

  const onCell = (record: KhaiBaoNCKH.Record) => ({
    onClick: () => {
      setRecord(record);
      setDanhSachMinhChung(record?.minhChung ?? []);
      setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien ?? []);
      setDanhSachDienGiaiGioNghienCuu(record?.dienGiai ?? []);
      setVisibleViewKhaiBao(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<KhaiBaoNCKH.Record>[] = [
    {
      title: 'Họ tên NCS/HVCH',
      dataIndex: ['tenSanPhamNCKH'],
      search: 'search',
      width: 180,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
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
          width: 80,
          onCell,
          render: (val: string, record: KhaiBaoNCKH.Record) =>
            record?.khaiBaoNCKH?.doiTuong === EDoiTuongHuongDanNCS.NCS ? 'x' : '',
        },
        {
          title: 'HVCH',
          dataIndex: 'doiTuong',
          align: 'center',
          search: 'search',
          width: 80,
          onCell,
          render: (val: string, record: KhaiBaoNCKH.Record) =>
            record?.khaiBaoNCKH?.doiTuong === EDoiTuongHuongDanNCS.HVCH ? 'x' : '',
        },
      ],
    },
    {
      title: 'Trách nhiệm hướng dẫn',
      align: 'center',
      onCell,
      // search: 'search',
      children: [
        {
          title: 'Chính',
          align: 'center',
          width: 80,
          onCell,
          render: (val: string, record: KhaiBaoNCKH.Record) =>
            record?.khaiBaoNCKH?.danhSachThanhVien?.find(
              (item) =>
                item.nguoiKhaiBao.maDinhDanh === initialState?.currentUser?.ma_dinh_danh ||
                item.nguoiKhaiBao?.userId?.toString() === record?.khaiBaoNCKH?.idNguoiTao,
            )?.vaiTroKhcn === EVaiTroKHCN.GV_HD_CHINH
              ? 'x'
              : '',
        },
        {
          title: 'Phụ',
          align: 'center',
          width: 80,
          onCell,
          render: (val: string, record: KhaiBaoNCKH.Record) => {
            const isPhu =
              record?.khaiBaoNCKH?.danhSachThanhVien?.find(
                (item) =>
                  item.nguoiKhaiBao.maDinhDanh === initialState?.currentUser?.ma_dinh_danh ||
                  item.nguoiKhaiBao?.userId?.toString() === record?.khaiBaoNCKH?.idNguoiTao,
              )?.vaiTroKhcn === EVaiTroKHCN.DONG_GV_HD;

            return <div>{isPhu ? 'x' : ''}</div>;
          },
        },
      ],
    },
    {
      title: 'Thời gian hướng dẫn',
      onCell,
      align: 'center',
      render: (record: KhaiBaoNCKH.Record) =>
        record?.khaiBaoNCKH?.thoiGianHuongDanBatDau &&
        record?.khaiBaoNCKH?.thoiGianHuongDanKetThuc ? (
          <div>
            {moment(record?.khaiBaoNCKH?.thoiGianHuongDanBatDau).format('MM/YYYY')} đến{' '}
            {moment(record?.khaiBaoNCKH?.thoiGianHuongDanKetThuc).format('MM/YYYY')}
          </div>
        ) : (
          <div />
        ),
      width: 100,
    },
    {
      title: 'Cơ sở đào tạo',
      align: 'center',
      width: 200,
      onCell,
      dataIndex: ['khaiBaoNCKH', 'coSoDaoTao'],
    },
    {
      title: 'DS người hướng dẫn',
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
          {val.length} người
        </Button>
      ),
    },
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Hướng dẫn Nghiên cứu sinh/Học viên cao học"
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng học viên cao học, nghiên cứu sinh"
        type={ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS}
        titleImport="Import dữ liệu học viên cao học, nghiên cứu sinh"
      />
    </>
  );
};

export default HuongDanNCS;
