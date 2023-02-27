import { getBanner } from '@/services/BannerPCoffee/bannercoffee';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<IBanner.Record[]>([]);
  const [loaiBieuMau, setLoaiBieuMau] = useState<string | undefined>(undefined);
  const [record, setRecord] = useState<IBanner.Record>({} as IBanner.Record);
  const [loading, setLoading] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [condition, setCondition] = useState<any>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const getBannerPCoffee = async () => {
    setLoading(true);
    const res = await getBanner({ page, limit, condition });
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total ?? 0);
    }
    setLoading(false);
  };
  return {
    setRecord,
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
    condition,
    setCondition,
    filterInfo,
    setFilterInfo,
    confirm,
    setLoading,
    getBannerPCoffee,
  };
};
