import useInitModel from '@/hooks/useInitModelSimple';
import {
  getDanhSachDaKhaiBao,
  getTinhGioNCKH,
  getTinhGioNCKHMe,
  getTinhGioNCKHPageable,
} from '@/services/ThongKeNCKH/thongkenckh';
import type { ThongKeNCKH } from '@/services/ThongKeNCKH/typings';
import { useState } from 'react';

export default () => {
  const objInitModel = useInitModel();
  const [record, setRecord] = useState<LyLichKhoaHoc.Record>();
  const [danhSach, setDanhSach] = useState<LyLichKhoaHoc.Record[]>([]);
  const [danhSachThongKeGio, setDanhSachThongKeGio] = useState<
    ThongKeNCKH.RecordThongKeChuyenVien[]
  >([]);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const { page, limit, setLoading, condition, setTotal } = objInitModel;
  const [dataThongKeGioNCKH, setDataThongKeGioNCKH] = useState<ThongKeNCKH.Record[]>([]);

  const getDanhSachDaKhaiBaoModel = async (idDot: string) => {
    if (!idDot) return;
    setLoading(true);
    const response = await getDanhSachDaKhaiBao(idDot, { page, limit, condition });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getTinhGioNCKHMeModel = async (payload: { namKhaiBao: number[] }) => {
    try {
      setLoading(true);
      const response = await getTinhGioNCKHMe(payload);
      setDataThongKeGioNCKH(response?.data?.data ?? []);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const getTinhGioNCKHModel = async (payload: {
    namKhaiBao: number[];
    idLyLichKhoaHoc: string;
  }) => {
    if (!payload.idLyLichKhoaHoc) return;
    try {
      setLoading(true);
      const response = await getTinhGioNCKH(payload);
      setDataThongKeGioNCKH(response?.data?.data ?? []);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const getTinhGioNCKHPageableModel = async () => {
    setLoading(true);
    const response = await getTinhGioNCKHPageable({ page, limit, condition });
    setDanhSachThongKeGio(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  return {
    danhSachThongKeGio,
    setDanhSachThongKeGio,
    getTinhGioNCKHPageableModel,
    getTinhGioNCKHModel,
    dataThongKeGioNCKH,
    setDataThongKeGioNCKH,
    getTinhGioNCKHMeModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    year,
    setYear,
    getDanhSachDaKhaiBaoModel,
    ...objInitModel,
  };
};
