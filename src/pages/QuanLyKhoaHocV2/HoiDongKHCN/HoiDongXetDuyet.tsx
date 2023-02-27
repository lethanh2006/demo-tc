import { ELoaiHoiDongKHCN } from '@/utils/constants';
import HoiDongKHCN from './components/TableHoiDong';

const HoiDongXetDuyet = () => {
  return <HoiDongKHCN loaiHoiDong={ELoaiHoiDongKHCN.XET_DUYET} />;
};

export default HoiDongXetDuyet;
