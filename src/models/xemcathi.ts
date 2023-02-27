import { useState } from 'react';
import { getMaMon } from '@/services/CaThi/cathi';
import { dataReqCaThi, MaMon } from '@/models/quanlycathi';
import { getCaThi, getCaThiGiamThi } from '@/services/XemCaThi/xemcathi';

export default () => {
  const [danhSach, setDanhSach] = useState<IXemCaThi.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<IXemCaThi.Record>();
  const [loading, setLoading] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [totalNoticeIcon, setTotalNoticeIcon] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [phamVi, setPhamVi] = useState<'Tất cả' | 'Hình thức đào tạo'>('Tất cả');
  const [listMaMon, setListMaMon] = useState<MaMon[]>(
    localStorage.getItem('subjects') ? JSON.parse(localStorage.getItem('subjects') as string) : [],
  );
  const getCaThiModel = async () => {
    setLoading(true);
    const res = await getCaThiGiamThi({ page: page, limit: limit }, condition);
    if (res) {
      setDanhSach(res?.data?.data?.result ?? []);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false);
  };
  const getMaMonModel = async () => {
    setLoading(true);
    const res = await getMaMon({ condition: undefined });
    if (res) {
      setListMaMon(res?.data?.data);
      localStorage.setItem('subjects', JSON.stringify(res?.data?.data));
    }
    setLoading(false);
  };
  return {
    phamVi,
    setPhamVi,
    totalNoticeIcon,
    getMaMonModel,
    listMaMon,
    setTotalNoticeIcon,
    danhSach,
    setDanhSach,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    record,
    setRecord,
    loading,
    setLoading,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    total,
    setTotal,
    page,
    limit,
    setPage,
    setLimit,
    getCaThiModel,
  };
};
