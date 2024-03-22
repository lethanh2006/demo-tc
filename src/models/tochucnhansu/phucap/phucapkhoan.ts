import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import {handleExportMau09, initPhucap} from "@/services/ToChucNhanSu/BangLuong/PhuCap/phucap";
import {message, Modal} from "antd";
import FormWaiting from "@/components/Loading/FormWaiting";
import fileDownload from "js-file-download";
import {getFilenameHeader} from "@/utils/utils";
import { PhuCapKhoan } from '@/services/ToChucNhanSu/BangLuong/PhuCap/PhuCapKhoan/typings';

export default () => {
	const objInit = useInitModel<PhuCapKhoan.IRecord>('phu-cap-quy-che-khoan', undefined, undefined, ipTaiChinh);

  const { getModel } = objInit;

  const handleInitData = async (thang: any, nam: any, getData?: () => void, mucChi?: any) => {
    try {
      FormWaiting('Đang khởi tạo')
      const res = await initPhucap('phu-cap-quy-che-khoan',thang, nam);
      if (res) {
        message.success('Khởi tạo thành công');
        if (getData) getData();
        else getModel();
      }
    } catch (e) {
      console.log(e);
    }finally {
      Modal.destroyAll();
    }
  };
  const handleExportMau09Model = async (thang?: any, nam?: any) => {
    try {
      FormWaiting('Hệ thống đang xuất mẫu');
      const res = await handleExportMau09('phu-cap-quy-che-khoan', thang, nam);
      if (res) {
        fileDownload(res?.data, `Mẫu 09_phu-cap-quy-che-khoan.xlsx`);
      }
    } catch (e) {
      console.log(e);
    } finally {
      Modal.destroyAll();
    }
  };

  return {
		...objInit,
    handleInitData,
    handleExportMau09Model

	};
};
