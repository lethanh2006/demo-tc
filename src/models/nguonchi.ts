import useInitModel from '@/hooks/useInitModel';
import {
  kichHoatNguonChi,
  tatKichHoatNguonChi,
} from '@/services/TaiChinh/Chi/TaiChinhNguonChi/taichinhnguonchi';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<NguonChi.Record>();
  const [danhSach, setDanhSach] = useState<NguonChi.Record[]>();
  const objInit = useInitModel('nguon-chi', 'condition', setDanhSach, setRecord);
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
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
    getNguonChiKichHoatModel,
  };
};
