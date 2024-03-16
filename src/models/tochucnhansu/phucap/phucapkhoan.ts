import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import {initPhucap} from "@/services/ToChucNhanSu/BangLuong/PhuCap/phucap";
import {message} from "antd";

export default () => {
	const objInit = useInitModel<PhuCapAnTrua.IRecord>('phu-cap-quy-che-khoan', undefined, undefined, ipTaiChinh);

  const { getModel } = objInit;

  const handleInitData = async (thang: any, nam: any, getData?: () => void, mucChi?: any) => {
    try {
      const res = await initPhucap('phu-cap-quy-che-khoan',thang, nam);
      if (res) {
        message.success('Khởi tạo thành công');
        if (getData) getData();
        else getModel();
      }
    } catch (e) {
      console.log(e);
    }
  };


  return {
		...objInit,
    handleInitData
	};
};
