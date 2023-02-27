import { useState } from 'react';
import {getLuanAn, getLuanAnSinhVien, getLuanVan} from "@/services/QuanLyThuVien/quanlythuvien";

export default () => {
  const [danhSach, setDanhSach] = useState<IThuVien.RecordLuanVan[]>([]);
  const [record, setRecord] = useState<IThuVien.RecordLuanVan>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getLuanVanModel = async (loai:string) => {
    setLoading(true)
    const res = await getLuanAn({
      page: page,
      limit: limit,
      cond: { ...condition, loai: loai },
    });
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false)

  };
  const getLuanVanSinhVienModel = async (loai:string) => {
    setLoading(true)
    const res = await getLuanAnSinhVien({
      page: page,
      limit: limit,
      cond: { ...condition, loai: loai },
    });
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false)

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
    getLuanVanModel,
    getLuanVanSinhVienModel
  };
};
