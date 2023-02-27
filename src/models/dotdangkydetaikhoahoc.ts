import useInitModel from '@/hooks/useInitModel';
import type { DotDangKy } from '@/services/QuanLyKhoaHocV2/DotDangKy/typings';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<DotDangKy.Record>();
  const [danhSach, setDanhSach] = useState<DotDangKy.Record[]>([]);
  const objInitModel = useInitModel(
    'de-tai-khcn/dot-dang-ky-khdt',
    'condition',
    setDanhSach,
    setRecord,
  );
  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInitModel,
  };
};
