import {
  countThongKeKhoaHoc,
  exportBaiBaoKhoaHoc,
  exportCongTrinhNCKHByMaDinhDanhAndNamThongKe,
  exportCongTrinhNCKHByNam,
  exportDeTaiNCKH,
  exportGioNCKHByNam,
  exportGioNCKHByNamAndMaDonVi,
  exportPhieuXacNhanKetQuaThamDinh,
  exportSoLuongBaiBaoKhoaHoc,
  exportSoLuongBaiBaoKhoaHocByNam,
  exportSoLuongDeTai,
  exportTongHopDanhSachISISCOPUS,
  getDSGVDaKhaiBao,
  getThongKeCongTrinhByIdDot,
  getThongKeCongTrinhByIdGiangVien,
  getThongKeCongTrinhMe,
  getTongKetByCode,
  getTongKetByUser,
} from '@/services/QuanLyKhoaHoc/quanlykhoahoc';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import FileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<QuanLyKhoaHoc.GiangVienKhaiBao[]>([]);
  const [danhSachAllGV, setDanhSachAllGV] = useState<QuanLyKhoaHoc.GiangVienKhaiBao[]>([]);
  const [record, setRecord] = useState<QuanLyKhoaHoc.TongKet>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [year, setYear] = useState<number>(2022);
  const [dataCount, setDataCount] = useState<QuanLyKhoaHoc.Count>({
    baiBaoKhoaHoc: 0,
    tacPhamThanhTich: 0,
    bangDocQuyenGiaiPhap: 0,
    sachPhucVuDaoTao: 0,
    huongDanNcsHvch: 0,
    nhiemVuKHCN: 0,
  });

  const [dataThongKeGeneral, setDataThongKeGeneral] = useState<QuanLyKhoaHoc.ThongKeGeneral[]>([]);

  const getTongKetByUserModel = async () => {
    setLoading(true);
    const response = await getTongKetByUser({ condition: { ...condition, namKhaiBao: year } });
    setRecord(response?.data?.data ?? []);
    setLoading(false);
  };

  const getAllDSGVDaKhaiBaoModel = async (maDonVi?: string) => {
    // setLoading(true);
    const response = await getDSGVDaKhaiBao({
      page: 1,
      limit: 1000,
      condition: { 'listNamKhaiBao.nam': year, maDonVi },
    });
    setDanhSachAllGV(response?.data?.data?.result ?? []);
    // setLoading(false);
  };

  const getDSGVDaKhaiBaoModel = async (limitParam?: number) => {
    setLoading(true);
    const response = await getDSGVDaKhaiBao({
      page,
      limit: limitParam || limit,
      condition: { ...condition, 'listNamKhaiBao.nam': year },
    });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total);
    setLoading(false);
  };

  const getTongKetByCodeModel = async (maDinhDanh?: string) => {
    setLoading(true);
    const response = await getTongKetByCode({ condition: { maDinhDanh, namKhaiBao: year } });
    setRecord(response?.data?.data);
    setLoading(false);
  };

  const countThongKeKhoaHocModel = async () => {
    const response = await countThongKeKhoaHoc({ condition: { namKhaiBao: year } });
    setDataCount(response?.data?.data);
  };

  const exportGioNCKHModel = async () => {
    setLoading(true);
    const response = condition?.maDonVi
      ? await exportGioNCKHByNamAndMaDonVi(condition?.maDonVi, year)
      : await exportGioNCKHByNam(year);
    FileDownload(
      response.data,
      condition?.maDonVi ? `gioNCKH-${condition?.maDonVi}-${year}.xlsx` : `gioNCKH${year}.zip`,
    );
    setLoading(false);
  };

  const exportCongTrinhNCKHByMaDinhDanhAndNamThongKeModel = async (maDinhDanh: string) => {
    setLoading(true);
    const response = await exportCongTrinhNCKHByMaDinhDanhAndNamThongKe(maDinhDanh, year);
    FileDownload(response.data, `NCKH-${maDinhDanh}-${year}.xlsx`);
    setLoading(false);
  };

  const exportCongTrinhNCKHByNamModel = async () => {
    setLoading(true);
    const response = await exportCongTrinhNCKHByNam(year);
    FileDownload(response.data, `NCKH-${year}.xlsx`);
    setLoading(false);
  };

  const exportBaiBaoKhoaHocModel = async (payload?: {
    namKhaiBao?: number;
    tapChiThuocLoai?: string;
    maDinhDanh?: string;
  }) => {
    setLoading(true);
    const response = await exportBaiBaoKhoaHoc({
      condition: payload,
    });
    FileDownload(response.data, `BaiBaiKhoaHoc-${year}.xlsx`);
    setLoading(false);
  };

  const exportDeTaiNCKHModel = async (payload?: {
    namKhaiBao?: number;
    capQuanLy?: string;
    maDinhDanh?: string;
  }) => {
    setLoading(true);
    const response = await exportDeTaiNCKH({
      condition: payload,
    });
    FileDownload(response.data, `DeTaiNCKH-${year}.xlsx`);
    setLoading(false);
  };

  const exportSoLuongBaiBaoKhoaHocByNamModel = async () => {
    setLoading(true);
    const response = await exportSoLuongBaiBaoKhoaHocByNam(year);
    FileDownload(response.data, `BaiBaiKhoaHoc-${year}.xlsx`);
    setLoading(false);
  };

  const exportSoLuongBaiBaoKhoaHocModel = async (payload?: any) => {
    setLoading(true);
    const response = await exportSoLuongBaiBaoKhoaHoc({
      condition: payload,
    });
    FileDownload(response.data, `BaiBaiKhoaHoc-${year}.xlsx`);
    setLoading(false);
  };

  const exportSoLuongDeTaiModel = async (payload?: any) => {
    setLoading(true);
    const response = await exportSoLuongDeTai(payload);
    FileDownload(response.data, 'SoLuongDeTai.xlsx');
    setLoading(false);
  };

  const exportPhieuXacNhanKetQuaThamDinhModel = async (payload: {
    namKhaiBao: number;
    maDonVi?: string;
  }) => {
    setLoading(true);
    const response = await exportPhieuXacNhanKetQuaThamDinh(payload);
    FileDownload(response.data, 'PhieuXacNhanKetQuaThamDinh.xlsx');
    setLoading(false);
  };

  const exportTongHopDanhSachISISCOPUSModel = async () => {
    setLoading(true);
    const response = await exportTongHopDanhSachISISCOPUS({ condition: { namKhaiBao: year } });
    FileDownload(response.data, `TongHopISI-Scopus-${year}.xlsx`);
    setLoading(false);
  };

  const getThongKeCongTrinhMeModel = async (idDotKhaiBao: string, loai?: ELoaiCongTrinhKhoaHoc) => {
    if (!idDotKhaiBao) return;
    setLoading(true);
    const res = await getThongKeCongTrinhMe(idDotKhaiBao, loai);
    setDataThongKeGeneral(res?.data?.data ?? []);
    setLoading(false);
  };
  const getThongKeCongTrinhByIdDotModel = async (
    idDotKhaiBao: string,
    loai?: ELoaiCongTrinhKhoaHoc,
  ) => {
    if (!idDotKhaiBao) return;
    setLoading(true);
    const res = await getThongKeCongTrinhByIdDot(idDotKhaiBao, loai);
    setDataThongKeGeneral(res?.data?.data ?? []);
    setLoading(false);
  };
  const getThongKeCongTrinhByIdGiangVienModel = async (
    idDotKhaiBao: string,
    idGiangVien: string,
    loai?: ELoaiCongTrinhKhoaHoc,
  ) => {
    setLoading(true);
    const res = await getThongKeCongTrinhByIdGiangVien(idDotKhaiBao, idGiangVien, loai);
    setDataThongKeGeneral(res?.data?.data ?? []);
    setLoading(false);
  };

  return {
    getThongKeCongTrinhByIdDotModel,
    dataThongKeGeneral,
    setDataThongKeGeneral,
    getThongKeCongTrinhMeModel,
    getThongKeCongTrinhByIdGiangVienModel,
    exportTongHopDanhSachISISCOPUSModel,
    exportPhieuXacNhanKetQuaThamDinhModel,
    exportSoLuongDeTaiModel,
    exportSoLuongBaiBaoKhoaHocModel,
    exportDeTaiNCKHModel,
    danhSachAllGV,
    getAllDSGVDaKhaiBaoModel,
    exportSoLuongBaiBaoKhoaHocByNamModel,
    exportBaiBaoKhoaHocModel,
    exportCongTrinhNCKHByNamModel,
    exportCongTrinhNCKHByMaDinhDanhAndNamThongKeModel,
    exportGioNCKHModel,
    year,
    setYear,
    dataCount,
    countThongKeKhoaHocModel,
    getTongKetByCodeModel,
    getDSGVDaKhaiBaoModel,
    getTongKetByUserModel,
    danhSach,
    setDanhSach,
    record,
    setRecord,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    loading,
    setLoading,
    visibleForm,
    setVisibleForm,
    edit,
    setEdit,
    total,
    setTotal,
    page,
    setPage,
    limit,
    setLimit,
  };
};
