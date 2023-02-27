import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { Button } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import KhaiBaoNCKHComponent from '../KhaiBaoNCKH';

const BangSangChe = () => {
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
      title: 'Tên bằng độc quyền sáng chế, giải pháp hữu ích',
      dataIndex: ['tenSanPhamNCKH'],
      search: 'search',
      width: 200,
      onCell,
      render: (val, record) => {
        return <div>{record?.khaiBaoNCKH?.tenSanPhamNCKH}</div>;
      },
    },
    {
      title: 'Tên cơ quan cấp',
      align: 'center',
      width: 150,
      onCell,
      dataIndex: ['khaiBaoNCKH', 'tenCoQuanCap'],
    },
    {
      title: 'Ngày cấp',
      align: 'center',
      dataIndex: ['khaiBaoNCKH', 'ngayCap'],
      onCell,
      render: (val) => <div>{val ? moment(val).format('DD/MM/YYYY') : ''}</div>,
      width: 100,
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
        titleTable="Bằng độc quyền sáng chế, giải pháp hữu ích"
        // Form={Form}
        mode
        columns={columns}
        titleMinhChung="Danh sách minh chứng của Bằng sáng chế"
        type={ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE}
        pathImport="bai-bao"
        titleImport="Import dữ liệu Bằng sáng chế"
        // linkImport="https://apiftu.aisenote.com/documents/fileUpload-1650093526035-importbaibao.xlsx"
      />
    </>
  );
};

export default BangSangChe;
