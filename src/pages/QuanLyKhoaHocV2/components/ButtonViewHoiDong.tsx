import type { HoiDong } from '@/services/QuanLyKhoaHocV2/HoiDong/typings';
import { Button } from 'antd';
import { useModel } from 'umi';

const ButtonViewHoiDong = (props: { recordHoiDong: HoiDong.Record }) => {
  const {
    setVisibleViewDetail,
    setDanhSachDeTai,
    setDanhSachThanhVienHoiDong,
    setDanhSachThanhVienThamDu,
    getByIdModel,
    loading,
  } = useModel('hoidongkhcn');

  const { recordHoiDong } = props;

  const handleViewDetailHoiDong = async () => {
    const record = await getByIdModel(recordHoiDong._id);
    setDanhSachDeTai(record?.danhSachDeTai ?? []);
    setDanhSachThanhVienHoiDong(record?.danhSachThanhVien ?? []);
    setDanhSachThanhVienThamDu(record?.danhSachThanhVienThamGia ?? []);
    setVisibleViewDetail(true);
  };

  return (
    <Button
      loading={loading}
      onClick={handleViewDetailHoiDong}
      style={{ padding: 0 }}
      size="small"
      type="link"
    >
      {recordHoiDong.ten}
    </Button>
  );
};

export default ButtonViewHoiDong;
