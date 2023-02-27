import {
  // getAllDotDangKyEd,
  getDotDangKyEdPageable,
  getDotDangKyEdTheoId,
  postDotDangKyEd,
  putDotDangKyEd,
  putKetThucDotDangKyEd,
  putKichHoatDotDangKyEd,
  deleteDotDangKyEd,
} from '@/services/QuanLySachEd/DotEd';

import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<DotDangKyEd.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<DotDangKyEd.Record>();
  const [recordDot, setRecordDot] = useState<DotDangKyEd.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getDotDangKyEdPageableModel = async () => {
    setLoading(true);
    const response = await getDotDangKyEdPageable({ page, limit, condition });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    if (response?.data?.data?.result?.length === 0 && response?.data?.data?.page !== 1) {
      setPage(response?.data?.data?.page - 1 ?? 1);
    }
    setLoading(false);
  };

  const getDotDangKyEdTheoIdModel = async (idDot: string) => {
    setLoading(true);
    const response = await getDotDangKyEdTheoId(idDot);
    setLoading(false);
    return response?.data?.data ?? null;
  };

  const postDotDangKyEdModel = async (payload: any) => {
    setLoading(true);
    const response = await postDotDangKyEd(payload);
    if (response.status === 201) {
      message.success('Tạo mới đợt đăng ký thành công!');
    }
    getDotDangKyEdPageableModel();
    setLoading(false);
  };
  const putDotDangKyEdModel = async (id: string, payload: any) => {
    setLoading(true);
    const response = await putDotDangKyEd(id, payload);
    if (response.status === 200) {
      message.success('Cập nhật đợt đăng ký thành công!');
    }
    getDotDangKyEdPageableModel();
    setLoading(false);
  };

  const deleteDotDangKyEdModel = async (id: string) => {
    setLoading(true);
    const response = await deleteDotDangKyEd(id);
    if (response?.status === 200) {
      message.success('Xoá đợt đăng ký thành công!');
    }
    getDotDangKyEdPageableModel();
    setLoading(false);
  };

  const putKetThucDotDangKyEdModel = async (id: string) => {
    setLoading(true);
    const response = await putKetThucDotDangKyEd(id);
    getDotDangKyEdPageableModel();
    if (response.status === 200) {
      message.success('Kết thúc đợt đăng ký thành công!');
    }
    setLoading(false);
  };

  const putKichHoatDotDangKyEdModel = async (id: string) => {
    setLoading(true);
    const response = await putKichHoatDotDangKyEd(id);
    getDotDangKyEdPageableModel();
    if (response.status === 200) {
      message.success('Kích hoạt đợt đăng ký thành công!');
    }
    setLoading(false);
  };

  return {
    getDotDangKyEdPageableModel,
    getDotDangKyEdTheoIdModel,
    postDotDangKyEdModel,
    putDotDangKyEdModel,
    deleteDotDangKyEdModel,
    putKetThucDotDangKyEdModel,
    putKichHoatDotDangKyEdModel,
    danhSach,
    limit,
    record,
    setRecord,
    recordDot,
    setRecordDot,
    page,
    loading,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    visible,
    setVisible,
    total,
    setTotal,
    setPage,
    setLimit,
  };
};
