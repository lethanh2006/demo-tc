import { useState } from 'react';
import { getThuVien } from '@/services/QuanLyThuVien/quanlythuvien';

export default () => {
  const [danhSach, setDanhSach] = useState<IThuVien.Record[]>([]);
  const [record, setRecord] = useState<IThuVien.Record>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [dataImportResponse, setDataImportResponse] = useState<any>();
  const [visiblePreview, setVisiblePreview] = useState<boolean>(false);
  const getThuVienModel = async () => {
    setLoading(true);
    const res = await getThuVien({ page: page, limit: limit, cond: condition });
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total ?? 0);
    }
    setLoading(false);
  };

  return {
    getThuVienModel,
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
    dataImportResponse,
    setDataImportResponse,
    visiblePreview,
    setVisiblePreview,
  };
};
