import useInitModel from '@/hooks/useInitModel';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';

export default () => {
  const objInit = useInitModel<KhoanThu.Record>('khoan-thu');

  return {
    ...objInit,
  };
};
