import useInitModel from '@/hooks/useInitModel';
import {
  getNguonThu,
  kichHoatNguonThu,
  tatKichHoatNguonThu,
} from '@/services/TaiChinh/Thu/TaiChinhNguonThu/taichinhnguonthu';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<NguonThu.Record>();
  const [danhSach, setDanhSach] = useState<NguonThu.Record[]>();
  const objInit = useInitModel('nguon-thu', 'condition', setDanhSach, setRecord);
  const { setLoading, page, limit, setTotal } = objInit;

  const kichHoatNguonThuModel = async (idNguonThu: string, getData: any) => {
    if (!idNguonThu) return;
    setLoading(true);
    await kichHoatNguonThu(idNguonThu);
    message.success('Kích hoạt thành công');
    getData();
  };

  const tatKichHoatNguonThuModel = async (idNguonThu: string, getData: any) => {
    if (!idNguonThu) return;
    setLoading(true);
    await tatKichHoatNguonThu(idNguonThu);
    message.success('Đã hủy kích hoạt');
    getData();
  };

  const getNguonThuModel = async () => {
    setLoading(true);
    const res = await getNguonThu({ page, limit });
    setDanhSach(res.data?.data?.result ?? []);
    setTotal(res.data?.data?.result ?? 0);
    setLoading(false);
  };

  return {
    getNguonThuModel,
    kichHoatNguonThuModel,
    tatKichHoatNguonThuModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
