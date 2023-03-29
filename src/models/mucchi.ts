import useInitModel from '@/hooks/useInitModel';
import { kichHoatMucChi, tatKichHoatMucChi } from '@/services/TaiChinh/Chi/MucChi/mucchi';
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import { message } from 'antd';

export default () => {
  const objInit = useInitModel<MucChi.Record>('muc-Chi');
  const { setLoading } = objInit;

  const kichHoatMucChiModel = async (idMucChi: string, getData: any) => {
    if (!idMucChi) return;
    setLoading(true);
    await kichHoatMucChi(idMucChi);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatMucChiModel = async (idMucChi: string, getData: any) => {
    if (!idMucChi) return;
    setLoading(true);
    await tatKichHoatMucChi(idMucChi);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  return {
    kichHoatMucChiModel,
    tatKichHoatMucChiModel,
    ...objInit,
  };
};
