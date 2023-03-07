import useInitModel from '@/hooks/useInitModel';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<KhoanChi.Record>();
  const [danhSach, setDanhSach] = useState<KhoanChi.Record[]>();
  const objInit = useInitModel('khoan-chi', 'condition', setDanhSach, setRecord);

  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
