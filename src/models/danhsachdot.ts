import { useState } from 'react';
import { getDanhSachDot } from '@/services/QuanLyThuVien/quanlythuvien';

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
  const [idDot, setIdDot] = useState<string>('');
  const [loai, setLoai] = useState<string>('');
  const getDanhSachDotModel = async (idDotDS: string) => {
    setLoading(true);
    const res = await getDanhSachDot({
      page: page,
      limit: limit,
      cond: { ...condition, idDot: idDotDS },
    });
    if (res) {
      setDanhSach(res?.data?.data?.result);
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
    getDanhSachDotModel,
    idDot,
    setIdDot,
    loai,setLoai
  };
};
