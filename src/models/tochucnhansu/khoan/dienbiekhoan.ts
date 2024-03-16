
import useInitModel from "@/hooks/useInitModel";
import { DienBienKhoan } from "@/services/ToChucNhanSu/Khoan/DienBienKhoan/typing";
import {ipNhanSu} from "@/utils/ip";

export default () => {
  const objInit = useInitModel<DienBienKhoan.IRecord>('dien-bien-khoan',undefined,undefined,ipNhanSu);

  return {
    ...objInit,
  };
};
