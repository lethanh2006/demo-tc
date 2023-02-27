import {
  exportLogDaGhiNhanSaoKeBIDVAndChuaGhiNhanThanhToan,
  exportLogDaGhiNhanThanhToanAndChuaSaoKeBIDV,
  getDuLieuNenPageable,
  getList,
  getSaoKePageable,
} from '@/services/DoiSoatThanhToan';
import FileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<DoiSoatThanhToan.IRecordGiaoDich[]>([]);
  const [record, setRecord] = useState<DoiSoatThanhToan.IRecordGiaoDich>();

  const [danhSachSaoKe, setDanhSachSaoKe] = useState<DoiSoatThanhToan.IRecordSaoKe[]>([]);
  const [danhSachDuLieuNen, setDanhSachDuLieuNen] = useState<DoiSoatThanhToan.IRecordDuLieuNen[]>(
    [],
  );
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getListGiaoDichModel = async (payload: { start: string; end: string }) => {
    setLoading(true);
    await getList({ page, limit, condition, ...payload })
      .then((response) => {
        setDanhSach(response?.data?.data?.result ?? []);
        setTotal(response?.data?.data?.total ?? 0);
      })
      .finally(() => setLoading(false));
  };

  const getSaoKePageableModel = async () => {
    setLoading(true);
    const res = await getSaoKePageable({ page, limit, condition });
    setDanhSachSaoKe(res?.data?.data?.result ?? []);
    setTotal(res?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getDuLieuNenPageableModel = async () => {
    setLoading(true);
    const res = await getDuLieuNenPageable({ page, limit, condition });
    setDanhSachDuLieuNen(res?.data?.data?.result ?? []);
    setTotal(res?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const exportGiaoDich = async (
    type: 'cong-thanh-toan' | 'sao-ke',
    payload: {
      seconds?: number;
      minutes?: number;
      hours?: number;
      days?: number;
      dateString?: number;
    },
  ) => {
    setLoading(true);
    const res =
      type === 'cong-thanh-toan'
        ? await exportLogDaGhiNhanThanhToanAndChuaSaoKeBIDV(payload)
        : await exportLogDaGhiNhanSaoKeBIDVAndChuaGhiNhanThanhToan(payload);
    FileDownload(res.data, `${type}.xlsx`);
    setLoading(false);
  };

  return {
    exportGiaoDich,
    getDuLieuNenPageableModel,
    danhSachDuLieuNen,
    setDanhSachDuLieuNen,
    danhSachSaoKe,
    setDanhSachSaoKe,
    getSaoKePageableModel,
    getListGiaoDichModel,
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
  };
};
