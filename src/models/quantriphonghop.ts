import { ECsvc } from '@/utils/constants';
import { message } from 'antd';
import { getCsvcById, getCsvcTheoLoai, postCsvc } from '@/services/VanPhongSo/vanphongso';
import { VanphongsoCsvc } from '@/services/VanPhongSo/typings';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<VanphongsoCsvc.PhongHopRecord[]>([]);
  const [record, setRecord] = useState<VanphongsoCsvc.PhongHopRecord>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getPhongHopModel = async (loaiCsvc: ECsvc.PHONG) => {
    setLoading(true);
    const response = await getCsvcTheoLoai({ loaiCsvc, page, limit, condition });
    setDanhSach(response?.data?.data ?? []);
    setTotal(response?.data?.data?.length ?? 0);
    setLoading(false);
  };

  const postPhongHopModel = async (payload: any) => {
    setLoading(true);
    try {
      await postCsvc(payload);
      message.success('Tạo thành công!');
    } catch (err) {
      setLoading(false);
    }
    setLoading(false);
  };

  const getCsvcByIdModel = async (id: string) => {
    setLoading(true);
    const response = await getCsvcById(id);
    setRecord(response?.data?.data ?? {});
    setLoading(false);
  };

  return {
    getPhongHopModel,
    postPhongHopModel,
    getCsvcByIdModel,
    danhSach,
    record,
    setRecord,
    loading,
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
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
  };
};
