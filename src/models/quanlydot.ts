import { useState } from 'react';
import {
  getAllChuyenNganh,
  getAllDot,
  getAllDotSinhVien,
  getDot,
  getDotSinhVien, getSetting
} from '@/services/QuanLyThuVien/quanlythuvien';
import {QUAN_LY_THU_VIEN} from "@/pages/QuanLyThuVien/Enum";

export default () => {
  const [danhSach, setDanhSach] = useState<IThuVien.RecordDot[]>([]);
  const [record, setRecord] = useState<IThuVien.RecordDot>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [dataAllDot, setDataAllDot] = useState<any>();
  const [dataAllDotFillter, setDataAllDotFillter] = useState<any>();
  const [dataAllChuyenNganh, setDataAllChuyenNganh] = useState<any>();
  const [dataSetting, setDataSetting] = useState<any>();
  const getDotModel = async () => {
    setLoading(true);
    const res = await getDot({ page: page, limit: limit, cond: condition });
    if (res) {
      setDanhSach(res?.data?.data?.result);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false);
  };
  const getDotSinhVienModel = async () => {
    setLoading(true);
    const res = await getDotSinhVien({ page: page, limit: limit, cond: condition });
    if (res) {
      setDanhSach(res?.data?.data?.result);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false);
  };
  const getAllDotModel = async (cond:any) => {
    const res = await getAllDot({ cond: { ...cond } });
    if (res) {
      setDataAllDot(res?.data?.data);
    }
  };
  const getAllDotFillterModel = async (cond:any) => {
    const res = await getAllDot({ cond: { ...cond } });
    if (res) {
      setDataAllDotFillter(res?.data?.data);
    }
  };
  const getAllDotSinhVienModel = async (cond:any) => {
    const res = await getAllDotSinhVien({ cond: { ...cond } });
    if (res) {
      setDataAllDot(res?.data?.data);
    }
  };
  const getAllChuyenNganhModel = async (cond?: any) => {
    const res = await getAllChuyenNganh(cond);
    if (res) {
      setDataAllChuyenNganh(res?.data?.data ?? []);
    }
  };
  const getSettingLuuChieu = async (type:'SO_LUU_CHIEU_LUAN_AN' | 'SO_LUU_CHIEU_LUAN_VAN' | 'SO_LUU_CHIEU_KHOA_LUAN') => {
    try {
      const res = await getSetting(type);
      if (res) {
        setDataSetting(res?.data?.value ?? 0);
      }
    } catch (e) {
      console.log(e);
    }
  };
  return {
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
    getDotModel,
    getAllDotModel,
    dataAllDot,
    getAllChuyenNganhModel,
    dataAllChuyenNganh,
    getAllDotSinhVienModel,
    getAllDotFillterModel,
    dataAllDotFillter,
    getDotSinhVienModel,
    dataSetting,setDataSetting,getSettingLuuChieu
  };
};
