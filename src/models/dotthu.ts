import useInitModel from '@/hooks/useInitModel';
import { kichHoatDotThu, tatKichHoatDotThu } from '@/services/TaiChinh/Thu/DotThu/dotthu';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { message } from 'antd';

export default () => {
  const objInit = useInitModel<DotThu.Record>('dot-thu');
  const { setLoading, getAllModel } = objInit;

  const kichHoatDotThuModel = async (idDotThu: string, getData: any) => {
    if (!idDotThu) return;
    setLoading(true);
    await kichHoatDotThu(idDotThu);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatDotThuModel = async (idDotThu: string, getData: any) => {
    if (!idDotThu) return;
    setLoading(true);
    await tatKichHoatDotThu(idDotThu);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  const getDotThuKichHoatModel = async (khoanThu?: string) => {
    return getAllModel(false, null, { kichHoat: true, khoanThu });
  };

  return {
    kichHoatDotThuModel,
    tatKichHoatDotThuModel,
    getDotThuKichHoatModel,
    ...objInit,
  };
};
