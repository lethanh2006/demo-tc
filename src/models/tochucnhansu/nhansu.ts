import useInitModel from '@/hooks/useInitModel';
import {ipNhanSu} from '@/utils/ip';
import {ThongTinNhanSu} from "@/services/ToChucNhanSu/NhanSu/typings";

export default () => {
  const objInit = useInitModel<ThongTinNhanSu.IRecord>('thong-tin-nhan-su', undefined, undefined, ipNhanSu);

  return {
    ...objInit,
  };
};
