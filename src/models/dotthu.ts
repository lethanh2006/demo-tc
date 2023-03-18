import useInitModel from '@/hooks/useInitModel';
import { kichHoatDotThu, tatKichHoatDotThu } from '@/services/TaiChinh/Thu/DotThu/dotthu';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<DotThu.Record>();
  const [danhSach, setDanhSach] = useState<DotThu.Record[]>();
  const objInit = useInitModel('dot-thu', 'condition', setDanhSach, setRecord);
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
    record,
    setRecord,
    danhSach,
    setDanhSach,
    getDotThuKichHoatModel,
    ...objInit,
  };
};
