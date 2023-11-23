import useInitModel from '@/hooks/useInitModel';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';

export default () => {
  const objInit = useInitModel<KhoanChi.Record>('khoan-chi');

  return {
    ...objInit,
  };
};
