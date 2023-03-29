import useInitModel from '@/hooks/useInitModel';
import {
  importMucThu,
  kichHoatMucThu,
  tatKichHoatMucThu,
} from '@/services/TaiChinh/Thu/MucThu/mucthu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<MucThu.Record>();
  const [danhSach, setDanhSach] = useState<MucThu.Record[]>();
  const objInit = useInitModel('muc-thu', 'condition', setDanhSach, setRecord);
  const { setLoading } = objInit;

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
    try {
      setLoading(true);
      await importMucThu(file);
      message.success('Import thành công');
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  return {
    kichHoatMucThuModel,
    tatKichHoatMucThuModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    importMucThuModel,
    ...objInit,
  };
};
