import {
  getLoaiThanhToan,
  putLoaiThanhToan,
  postLoaiThanhToan,
  delLoaiThanhToan,
} from '@/services/LoaiThanhToan/loaithanhtoan';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<LoaiThanhToan.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loaiLoaiThanhToan, setLoaiLoaiThanhToan] = useState<string>('Tất cả');
  const [record, setRecord] = useState<LoaiThanhToan.Record>({} as LoaiThanhToan.Record);
  const [loading, setLoading] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [phamVi, setPhamVi] = useState<'Tất cả' | 'Hình thức đào tạo'>('Hình thức đào tạo');
  const getLoaiThanhToanModel = async (pageParam?: number, limitParam?: number) => {
    setLoading(true);
    const response = await getLoaiThanhToan({
      page: pageParam || page,
      limit: limitParam || limit,
      condition: { ...condition, phamVi },
    });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const postLoaiThanhToanModel = async (payload: LoaiThanhToan.Record) => {
    try {
      setLoading(true);
      await postLoaiThanhToan(payload);
      message.success('Thêm thành công');
      getLoaiThanhToanModel();
      setVisibleForm(false);
    } catch (error) {
      setLoading(false);
    }
    setLoading(false);
  };
  const putLoaiThanhToanModel = async (payload: { id: string; data: LoaiThanhToan.Record }) => {
    setLoading(true);
    await putLoaiThanhToan(payload);
    message.success('Sửa thành công');
    setLoading(false);
    getLoaiThanhToanModel();
    setVisibleForm(false);
  };

  const delLoaiThanhToanModel = async (payload: { id: string }) => {
    setLoading(true);
    await delLoaiThanhToan(payload);
    message.success('Xóa thành công');
    getLoaiThanhToanModel();
    setLoading(false);
  };

  return {
    phamVi,
    setPhamVi,
    setDanhSach,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    setRecord,
    postLoaiThanhToanModel,
    putLoaiThanhToanModel,
    delLoaiThanhToanModel,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    setLoaiLoaiThanhToan,
    setPage,
    setLimit,
    danhSach,
    record,
    loading,
    total,
    page,
    loaiLoaiThanhToan,
    limit,
    getLoaiThanhToanModel,
  };
};
