import {
  getDanhSachBuoiHocByIdLopTinChi,
  getDanhSachSinhVienDiemDanh,
  giangVienDiemDanh,
  giangVienLuuThongTinBuoiHoc,
  khoiTaoDiemDanhByIdBuoiHoc,
} from '@/services/LopTinChi/diemdanh';
import type { BuoiHoc } from '@/services/LopTinChi/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<BuoiHoc.Record[]>([]);
  const [record, setRecord] = useState<BuoiHoc.Record>();
  const [recordDSSV, setRecordDSSV] = useState<BuoiHoc.ListSinhVien>();
  const [loading, setLoading] = useState<boolean>(false);

  const getDanhSachBuoiHocByIdLopTinChiModel = async (idLopTinChi: number) => {
    setLoading(true);
    const response = await getDanhSachBuoiHocByIdLopTinChi(idLopTinChi);
    const data: BuoiHoc.Record[] = response?.data?.data ?? [];
    setDanhSach(data);
    setLoading(false);
    return Promise.resolve(data);
  };

  const getDanhSachSinhVienDiemDanhModel = async (buoi_hoc_id?: number) => {
    setLoading(true);
    const response = await getDanhSachSinhVienDiemDanh(buoi_hoc_id ?? record?.id ?? 0);
    setRecordDSSV(response?.data?.data ?? {});
    setLoading(false);
  };

  const khoiTaoDiemDanhByIdBuoiHocModel = async (buoi_hoc_id: number) => {
    const response = await khoiTaoDiemDanhByIdBuoiHoc(buoi_hoc_id);
    if (response?.data?.statusCode === 201) await getDanhSachSinhVienDiemDanhModel(buoi_hoc_id);
  };

  const giangVienDiemDanhModel = async (dataDiemDanh: {
    danhSachDiemDanh: { id: number; diem_cong: number; trang_thai: string }[];
  }) => {
    if (!record?.id) return;
    setLoading(true);
    await giangVienDiemDanh(record.id, dataDiemDanh);
    setLoading(false);
    message.success('Điểm danh thành công');
  };

  const giangVienLuuThongTinBuoiHocModel = (dataBuoiHoc: any) => {
    if (!record?.id) return;
    return giangVienLuuThongTinBuoiHoc(record.id, dataBuoiHoc).then(() => {
      message.success('Cập nhật thành công');
    });
  };

  return {
    giangVienDiemDanhModel,
    setRecordDSSV,
    recordDSSV,
    getDanhSachSinhVienDiemDanhModel,
    khoiTaoDiemDanhByIdBuoiHocModel,
    loading,
    getDanhSachBuoiHocByIdLopTinChiModel,
    danhSach,
    setDanhSach,
    record,
    setRecord,
    giangVienLuuThongTinBuoiHocModel,
  };
};
