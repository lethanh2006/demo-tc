import useInitModel from '@/hooks/useInitModel';
import type { DotKhaiBaoKHCN } from '@/services/DotKhaiBaoKHCN/typings';

import { useState } from 'react';

export default () => {
  const [current, setCurrent] = useState<number>(0);
  const [record, setRecord] = useState<DotKhaiBaoKHCN.Record>();
  const [danhSach, setDanhSach] = useState<DotKhaiBaoKHCN.Record[]>([]);
  const objInitModel = useInitModel(
    'quan-ly-khcn/dot-khai-bao-khcn',
    'condition',
    setDanhSach,
    setRecord,
  );

  return {
    current,
    setCurrent,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInitModel,
  };
};
