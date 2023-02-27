import { ELoaiHoiDongKHCN } from '@/utils/constants';
import HoiDongKHCN from './components/TableHoiDong';

const HoiDongXetDuyet = () => {
  return <HoiDongKHCN loaiHoiDong={ELoaiHoiDongKHCN.DE_CUONG} />;
};

export default HoiDongXetDuyet;
