import useInitModel from '@/hooks/useInitModel';
import {
  importMucThu,
  kichHoatMucThu,
  tatKichHoatMucThu,
} from '@/services/TaiChinh/Thu/MucThu/mucthu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { message } from 'antd';

export default () => {
  const objInit = useInitModel<MucThu.Record>('muc-thu');
  const { setLoading, setFormSubmiting, formSubmiting } = objInit;

  const kichHoatMucThuModel = async (idMucThu: string, getData: any) => {
    if (!idMucThu) return;
    setLoading(true);
    await kichHoatMucThu(idMucThu);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatMucThuModel = async (idMucThu: string, getData: any) => {
    if (!idMucThu) return;
    setLoading(true);
    await tatKichHoatMucThu(idMucThu);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  const importMucThuModel = async (file: any) => {
    if (formSubmiting) return;
    setFormSubmiting(true);
    try {
      const res = await importMucThu(file);
      message.success('Import thành công');
      return res.data;
    } catch (err) {
      return Promise.reject(err);
    } finally {
      setFormSubmiting(false);
    }
  };

  return {
    kichHoatMucThuModel,
    tatKichHoatMucThuModel,
    importMucThuModel,
    ...objInit,
  };
};
