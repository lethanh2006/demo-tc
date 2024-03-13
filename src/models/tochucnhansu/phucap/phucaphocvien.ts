import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { useState } from 'react';
import {dataHocVien} from "@/pages/BangLuong/PhuCap/PhuCapHocVien/data";
import {initPhucap} from "@/services/ToChucNhanSu/BangLuong/PhuCap/phucap";
import {message} from "antd";

export default () => {
	const objInit = useInitModel<PhuCapAnTrua.IRecord>('phu-cap-hoc-vien', undefined, undefined, ipTaiChinh);
	const [dataPhake, setDataPhake] = useState<any[]>(dataHocVien);

  const { getModel } = objInit;

  const handleInitData = async (thang: any, nam: any, getData?: () => void) => {
    try {
      const res = await initPhucap('phu-cap-hoc-vien',thang, nam);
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
		dataPhake,
		setDataPhake,
		...objInit,
    handleInitData
	};
};
