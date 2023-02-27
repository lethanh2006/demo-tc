import {
  addBieuMau,
  delBieuMau,
  exportKetQuaKhaoSat,
  getAllBieuMau,
  getBieuMauAdmin,
  getBieuMauById,
  getBieuMauThongKe,
  getBieuMauUser,
  getIdBieuMauDaTraLoi,
  initBieuMauTracNghiem,
  kichHoatBieuMau,
  putBieuMau,
  traLoiBieuMau,
} from '@/services/BieuMau/bieumau';
import type { BieuMau } from '@/services/BieuMau/typings';
import type { ELoaiBieuMau } from '@/utils/constants';
import { message } from 'antd';
import { useForm } from 'antd/lib/form/Form';
import FileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<BieuMau.Record[]>([]);
  const [loaiBieuMau, setLoaiBieuMau] = useState<ELoaiBieuMau>();
  const [listIdBieuMauDaTraLoi, setListIdBieuMauDaTraLoi] = useState<string[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<BieuMau.Record>({} as BieuMau.Record);
  const [thongKe, setThongKe] = useState<BieuMau.ThongKe>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [current, setCurrent] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [phamVi, setPhamVi] = useState<'Tất cả' | 'Hình thức đào tạo'>('Tất cả');
  const [formCauHinhBieuMau] = useForm();
  const getBieuMauAdminModel = async (loaiParam?: string) => {
    setLoading(true);
    const response = await getBieuMauAdmin({
      page,
      limit,
      condition: { ...condition, loai: condition?.loai || loaiParam || loaiBieuMau },
      sort: { _id: -1 },
    });
    if (page > 1 && response?.data?.data?.result?.length === 0) {
      setPage(page - 1);
      return;
    }
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total || response?.data?.data?.length);
    setLoading(false);
  };

  const getBieuMauUserModel = async (loaiParam?: string) => {
    setLoading(true);
    const response = await getBieuMauUser({ page, limit, loai: loaiParam || loaiBieuMau });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getBieuMauByIdModel = async (id: string) => {
    setLoading(true);
    const response = await getBieuMauById({ id });
    setRecord(response?.data?.data ?? {});
    setLoading(false);
    return response?.data?.data ?? {};
  };

  const addBieuMauModel = async (payload: BieuMau.Record, getData?: any) => {
    try {
      setLoading(true);
      await addBieuMau(payload);
      message.success('Thêm thành công');
      setLoading(false);
      if (getData) {
        getData();
      } else {
        getBieuMauAdminModel();
      }

      setVisibleForm(false);
    } catch (error) {
      setLoading(false);
    }
  };
  const putBieuMauModel = async (payload: { id: string; data: BieuMau.Record }, getData?: any) => {
    try {
      setLoading(true);
      await putBieuMau(payload);
      message.success('Sửa thành công');
      setLoading(false);
      if (getData) {
        getData();
      } else {
        getBieuMauAdminModel();
      }
      setVisibleForm(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const kichHoatBieuMauModel = async (payload: { id: string; data: { kichHoat: boolean } }) => {
    setLoading(true);
    await kichHoatBieuMau(payload);
    message.success('Xử lý thành công');
    setLoading(false);
    getBieuMauAdminModel();
  };

  const delBieuMauModel = async (payload: { id: string }) => {
    try {
      setLoading(true);
      await delBieuMau(payload);
      message.success('Xóa thành công');
      getBieuMauAdminModel();
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const getBieuMauThongKeModel = async (id: string) => {
    setLoading(true);
    const response = await getBieuMauThongKe({ id });
    setThongKe(response?.data?.data ?? {});
    setLoading(false);
  };

  const getIdBieuMauDaTraLoiModel = async () => {
    setLoading(true);
    const response = await getIdBieuMauDaTraLoi(loaiBieuMau);
    setListIdBieuMauDaTraLoi(response?.data?.data ?? []);
    setLoading(false);
  };

  const traLoiBieuMauModel = async (payload: {
    idBieuMau: string;
    danhSachTraLoi: KhaiBaoSucKhoe.TraLoiRecord[];
    idDot: string;
  }) => {
    setLoading(true);
    await traLoiBieuMau(payload);
    message.success('Gửi câu trả lời thành công');
    getIdBieuMauDaTraLoiModel();
    setLoading(false);
    setVisibleForm(false);
  };

  const exportKetQuaKhaoSatModel = async (payload: { idKhaoSat: string }) => {
    try {
      setLoading(true);
      const response = await exportKetQuaKhaoSat(payload);
      FileDownload(response.data, 'ketquakhaosat.xlsx');
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const getAllBieuMauModel = async (paramCondition?: any) => {
    setLoading(true);
    const res = await getAllBieuMau({ ...condition, ...paramCondition });
    setDanhSach(res?.data?.data ?? []);
    setLoading(false);
  };

  const initBieuMauTracNghiemModel = async (idDot: string, idBieuMau: string) => {
    setLoading(true);
    await initBieuMauTracNghiem({ idBieuMau, idDot });
    setLoading(false);
  };

  return {
    initBieuMauTracNghiemModel,
    getAllBieuMauModel,
    setDanhSach,
    exportKetQuaKhaoSatModel,
    phamVi,
    setPhamVi,
    current,
    setCurrent,
    getIdBieuMauDaTraLoiModel,
    listIdBieuMauDaTraLoi,
    setListIdBieuMauDaTraLoi,
    traLoiBieuMauModel,
    getBieuMauThongKeModel,
    thongKe,
    setThongKe,
    getBieuMauAdminModel,
    filterInfo,
    condition,
    setCondition,
    setFilterInfo,
    kichHoatBieuMauModel,
    getBieuMauByIdModel,
    getBieuMauUserModel,
    setRecord,
    addBieuMauModel,
    putBieuMauModel,
    delBieuMauModel,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    setLoaiBieuMau,
    setPage,
    setLimit,
    danhSach,
    record,
    loading,
    total,
    page,
    loaiBieuMau,
    limit,
    formCauHinhBieuMau,
  };
};
