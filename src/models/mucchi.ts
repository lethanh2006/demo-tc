import useInitModel from '@/hooks/useInitModel';
import { kichHoatMucChi, tatKichHoatMucChi } from '@/services/TaiChinh/Chi/MucChi/mucchi';
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<MucChi.Record>();
  const [danhSach, setDanhSach] = useState<MucChi.Record[]>();
  const objInit = useInitModel('muc-Chi', 'condition', setDanhSach, setRecord);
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
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
