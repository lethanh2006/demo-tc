import useInitModel from '@/hooks/useInitModel';
import { kichHoatDotChi, tatKichHoatDotChi } from '@/services/TaiChinh/Chi/DotChi/dotchi';
import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<DotChi.Record>();
  const [danhSach, setDanhSach] = useState<DotChi.Record[]>();
  const objInit = useInitModel('dot-chi', 'condition', setDanhSach, setRecord);
  const { setLoading } = objInit;

  const kichHoatDotChiModel = async (idDotChi: string, getData: any) => {
    if (!idDotChi) return;
    setLoading(true);
    await kichHoatDotChi(idDotChi);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatDotChiModel = async (idDotChi: string, getData: any) => {
    if (!idDotChi) return;
    setLoading(true);
    await tatKichHoatDotChi(idDotChi);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  return {
    kichHoatDotChiModel,
    tatKichHoatDotChiModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
