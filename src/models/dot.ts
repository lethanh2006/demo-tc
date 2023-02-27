import useInitModel from '@/hooks/useInitModel';
import { getDotMe, kichHoatDot } from '@/services/Dot/dot';
import type { Dot } from '@/services/Dot/typings';
import { EThoiGianDot } from '@/utils/constants';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<Dot.Record>();
  const [danhSach, setDanhSach] = useState<Dot.Record[]>();
  const [thoiGian, setThoiGian] = useState<EThoiGianDot>(EThoiGianDot.DANG_DIEN_RA);
  const objInit = useInitModel('dot', 'condition', setDanhSach, setRecord);
  const { setLoading, page, limit, condition, setTotal, sort } = objInit;

  const kichHoatDotModel = async (idDot: string, getData: any) => {
    if (!idDot) return;
    setLoading(true);
    await kichHoatDot(idDot);
    message.success('Xử lý thành công');
    getData();
  };

  const getDotMeModel = async () => {
    setLoading(true);
    const res = await getDotMe({ thoiGian, condition, page, limit, sort });
    setDanhSach(res?.data?.data?.result ?? []);
    setTotal(res?.data?.data?.total ?? 0);
    setLoading(false);
  };

  return {
    thoiGian,
    setThoiGian,
    getDotMeModel,
    kichHoatDotModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInit,
  };
};
