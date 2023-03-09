import useInitModel from '@/hooks/useInitModel';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<ChiTietThu.Record>();
  const [danhSach, setDanhSach] = useState<ChiTietThu.Record[]>();
  const objInit = useInitModel('chi-tiet-thu', 'condition', setDanhSach, setRecord);

  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
