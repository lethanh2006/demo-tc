import useInitModel from '@/hooks/useInitModel';
import {
  kichHoatNguonThu,
  tatKichHoatNguonThu,
} from '@/services/TaiChinh/Thu/TaiChinhNguonThu/taichinhnguonthu';
import { message } from 'antd';

export default () => {
  const objInit = useInitModel<NguonThu.Record>('nguon-thu');
  const { setLoading, getAllModel } = objInit;

  const kichHoatNguonThuModel = async (idNguonThu: string, getData: any) => {
    if (!idNguonThu) return;
    setLoading(true);
    await kichHoatNguonThu(idNguonThu);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatNguonThuModel = async (idNguonThu: string, getData: any) => {
    if (!idNguonThu) return;
    setLoading(true);
    await tatKichHoatNguonThu(idNguonThu);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  const getNguonThuKichHoatModel = async () => {
    return getAllModel(false, undefined, { kichHoat: true });
  };

  return {
    ...objInit,
    kichHoatNguonThuModel,
    tatKichHoatNguonThuModel,
    getNguonThuKichHoatModel,
  };
};
