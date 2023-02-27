import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc, ELoaiTacPhamThanhTich } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const TacPhamThanhTich = () => {
  const {
    setRecord,
    setDanhSachThanhVien,
    setDanhSachMinhChung,
    setVisibleViewKhaiBao,
    setDanhSachDienGiaiGioNghienCuu,
    setTypeList,
    setVisibleList,
  } = useModel('khaibaonckh');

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
      title: 'Tên tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu TDTT',
      onCell,
      render: (record: KhaiBaoNCKH.Record) => {
        return (
          <div>
            {record?.khaiBaoNCKH?.loai === ELoaiTacPhamThanhTich.TAC_PHAM
              ? record?.khaiBaoNCKH?.tenSanPhamNCKH
              : record?.khaiBaoNCKH?.noiDungThanhTich}
          </div>
        );
      },
      width: 300,
    },
    {
      onCell,
      title: 'Cơ quan/tổ chức công nhận',
      align: 'center',
      width: 200,
      dataIndex: ['khaiBaoNCKH', 'coQuanToChucCongNhan'],
    },

    {
      onCell,
      title: 'Giải thưởng cấp Quốc gia/Quốc tế',
      dataIndex: ['khaiBaoNCKH', 'capGiaiThuongTPTT'],
      align: 'center',
      width: '200px',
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
  ];

  return (
    <>
      <KhaiBaoNCKHComponent
        onCell={onCell}
        titleTable="Tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu thể dục thể thao đạt giải thưởng quốc gia, quốc tế"
        // Form={Form}
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng của Tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu thể dục thể thao đạt giải thưởng quốc gia, quốc tế"
        type={ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH}
        pathImport="bai-bao"
        titleImport="Import dữ liệu Tác phẩm nghệ thuật, thành tích huấn luyện, thi đấu thể dục thể thao đạt giải thưởng quốc gia, quốc tế"
        // linkImport="https://apiftu.aisenote.com/documents/fileUpload-1650093526035-importbaibao.xlsx"
      />
    </>
  );
};

export default TacPhamThanhTich;
