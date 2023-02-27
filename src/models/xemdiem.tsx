import { useState } from 'react';
import { getMaMon } from '@/services/CaThi/cathi';
import { dataReqCaThi, MaMon } from '@/models/quanlycathi';
import { getCaThi } from '@/services/XemCaThi/xemcathi';
import { getDiem } from '@/services/XemDiem/xemdiem';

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
  const getDiemModel = async (idCaThi: string) => {
    setLoading(true);
    const res = await getDiem({ page: page, limit: limit, cond: {...condition,nganHangDeId:idCaThi} });
    if (res) {
      setDanhSach(res?.data?.data?.data);
      setTotal(res?.data?.data?.total);
    }
    setLoading(false);
  };
  return {
    phamVi,
    setPhamVi,
    totalNoticeIcon,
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
    getDiemModel,
  };
};
