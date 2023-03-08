import useInitModel from '@/hooks/useInitModel';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<QuyTaiChinh.Record>();
  const [danhSach, setDanhSach] = useState<QuyTaiChinh.Record[]>();
  const objInit = useInitModel('quy', 'condition', setDanhSach, setRecord);

  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
