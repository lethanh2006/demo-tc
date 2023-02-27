import {
  getThongKeGioGiangByNam,
  getThongKeGioGiangChiTiet,
} from '@/services/ThongKeGioGiang/thongkegiogiang';

import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<ThongKeGioGiang.Record>();
  const [danhSach, setDanhSach] = useState<ThongKeGioGiang.Record[]>([]);
  const [danhSachChiTiet, setDanhSachChiTiet] = useState<ThongKeGioGiang.IRecordChiTiet[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const giangVienGetThongKeGioGiangByNamModel = async (idNam?: number) => {
    if (!idNam) return;
    setLoading(true);
    const response = await getThongKeGioGiangByNam(idNam);
    const data = response?.data?.data ?? [];
    setDanhSach(data);
    setLoading(false);
    return data;
  };

  const giangVienGetThongKeGioGiangChiTietModel = async (idNam?: number, idHinhThuc?: number) => {
    if (!idNam) return;
    if(!idHinhThuc) {
      const response = await getThongKeGioGiangChiTiet(idNam);
      const data = response?.data?.data ?? [];
      setDanhSachChiTiet(data);
      return data;
    }
    const response = await getThongKeGioGiangChiTiet(idNam, idHinhThuc);
    const data = response?.data?.data ?? [];
    setDanhSachChiTiet(data);
    return data;
  };

  return {
    danhSach,
    setDanhSach,
    record,
    setRecord,
    loading,
    setLoading,
    giangVienGetThongKeGioGiangByNamModel,
    danhSachChiTiet,
    setDanhSachChiTiet,
    giangVienGetThongKeGioGiangChiTietModel,
  };
};
