import { getTaiKhoanEdPageable } from '@/services/QuanLySachEd/TaiKhoan';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<TaiKhoanEd.Record[]>([]);
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<TaiKhoanEd.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getTaiKhoanEdPageableModel = async () => {
    setLoading(true);
    const response = await getTaiKhoanEdPageable({ page, limit, cond: { ...condition } });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  return {
    getTaiKhoanEdPageableModel,
    danhSach,
    limit,
    record,
    page,
    loading,
    condition,
    setCondition,
    visible,
    setVisible,
    total,
    setTotal,
    setPage,
    setLimit,
    setRecord,
    filterInfo,
    setFilterInfo,
  };
};
