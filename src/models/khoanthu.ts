import useInitModel from '@/hooks/useInitModel';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { getNguonThu } from '@/services/TaiChinh/Thu/TaiChinhNguonThu/taichinhnguonthu';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<KhoanThu.Record>();
  const [danhSach, setDanhSach] = useState<KhoanThu.Record[]>();
  const objInit = useInitModel('khoan-thu', 'condition', setDanhSach, setRecord);
  const { setLoading, page, limit, setTotal } = objInit;

  const getNguonThuModel = async () => {
    setLoading(true);
    const res = await getNguonThu({ page, limit });
    setDanhSach(res.data?.data?.result ?? []);
    setTotal(res.data?.data?.result ?? 0);
    setLoading(false);
  };

  return {
    getNguonThuModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
