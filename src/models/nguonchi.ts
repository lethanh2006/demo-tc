import useInitModel from '@/hooks/useInitModel';
import {
  kichHoatNguonChi,
  tatKichHoatNguonChi,
} from '@/services/TaiChinh/Chi/TaiChinhNguonChi/taichinhnguonchi';
import { message } from 'antd';

export default () => {
  const objInit = useInitModel<NguonChi.Record>('nguon-chi');
  const { setLoading, getAllModel } = objInit;

  const kichHoatNguonChiModel = async (idNguonChi: string, getData: any) => {
    if (!idNguonChi) return;
    setLoading(true);
    await kichHoatNguonChi(idNguonChi);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatNguonChiModel = async (idNguonChi: string, getData: any) => {
    if (!idNguonChi) return;
    setLoading(true);
    await tatKichHoatNguonChi(idNguonChi);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  const getNguonChiKichHoatModel = async () => {
    return getAllModel(false, null, { kichHoat: true });
  };

  return {
    kichHoatNguonChiModel,
    tatKichHoatNguonChiModel,
    ...objInit,
    getNguonChiKichHoatModel,
  };
};
