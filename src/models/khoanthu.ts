import useInitModel from '@/hooks/useInitModel';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<KhoanThu.Record>();
  const [danhSach, setDanhSach] = useState<KhoanThu.Record[]>();
  const objInit = useInitModel('khoan-thu', 'condition', setDanhSach, setRecord);

  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
