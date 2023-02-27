import { ELoaiHoiDongKHCN } from '@/utils/constants';
import HoiDongKHCN from './components/TableHoiDong';

const HoiDongNghiemThuDeTai = () => {
  return <HoiDongKHCN loaiHoiDong={ELoaiHoiDongKHCN.NGHIEM_THU} />;
};

export default HoiDongNghiemThuDeTai;
