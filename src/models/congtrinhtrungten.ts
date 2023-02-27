import { searchCongTrinhTrungByTen } from '@/services/KhaiBaoNCKH/khaibaonckh';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { useState } from 'react';

export default () => {
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [danhSach, setDanhSach] = useState<KhaiBaoNCKH.CongTrinhTrungTen[]>([]);
  const [record, setRecord] = useState<KhaiBaoNCKH.CongTrinhTrungTen>();
  const [condition, setCondition] = useState<any>({});
  const [filterInfo, setFilterInfo] = useState<any>({});
  const searchCongTrinhTrungByTenModel = async (payload: {
    ten: string;
    danhMucNCKH: ELoaiCongTrinhKhoaHoc;
    id?: string;
  }) => {
    try {
      setLoading(true);
      const response = await searchCongTrinhTrungByTen({ ...payload, page, limit });
      setDanhSach(response?.data?.data?.result ?? []);
      setTotal(response?.data?.data?.total ?? 0);
      setLoading(false);
      return response?.data?.data?.result ?? [];
    } catch (err) {
      setLoading(false);
    }
  };

  return {
    record,
    setRecord,
    condition,
    setCondition,
    filterInfo,
    setFilterInfo,
    page,
    setPage,
    limit,
    setLimit,
    total,
    setTotal,
    loading,
    setLoading,
    danhSach,
    setDanhSach,
    searchCongTrinhTrungByTenModel,
  };
};
