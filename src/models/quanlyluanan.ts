import { useState } from 'react';
import {getDot, getLuanAn, getLuanAnSinhVien} from '@/services/QuanLyThuVien/quanlythuvien';
import {useAccess} from "umi";

export default () => {
  const [danhSach, setDanhSach] = useState<IThuVien.RecordLuanAn[]>([]);
  const [record, setRecord] = useState<IThuVien.RecordLuanAn>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const getLuanAnModel = async () => {
    setLoading(true);

      const res =await getLuanAn({
        page: page,
        limit: limit,
        cond: { ...condition, loai: 'Luận án' },
      });
      if (res) {
        setDanhSach(res?.data?.data?.result ?? []);
        setTotal(res?.data?.data?.total);
      }


    setLoading(false);
  };
  const getLuanAnSinhVienModel = async () => {
    setLoading(true);

    const res =await getLuanAnSinhVien({
      page: page,
      limit: limit,
      cond: { ...condition, loai: 'Luận án' },
    });
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total);
    }


    setLoading(false);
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
    getLuanAnModel,
    getLuanAnSinhVienModel
  };
};
