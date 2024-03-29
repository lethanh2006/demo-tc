import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';
import FormWaiting from "@/components/Loading/FormWaiting";
import { handleExportMauNganHang} from "@/services/ToChucNhanSu/BangLuong/PhuCap/phucap";
import fileDownload from "js-file-download";
import {Modal} from "antd";

export default () => {
	const objInit = useInitModel<BangLuongPhaseSecond.IRecord>('bang-luong-dot-hai', undefined, undefined, ipTaiChinh);

  const handleExportMauNganHangModel = async (thang?: any, nam?: any) => {
    try {
      FormWaiting('Hệ thống đang xuất mẫu');
      const res = await handleExportMauNganHang('bang-luong-dot-hai', thang, nam);
      if (res) {
        fileDownload(res?.data, `Mẫu ngan_hang_bang_luong.xlsx`);
      }
    } catch (e) {
      console.log(e);
    } finally {
      Modal.destroyAll();
    }
  };

	return {
		...objInit,
    handleExportMauNganHangModel
	};
};
