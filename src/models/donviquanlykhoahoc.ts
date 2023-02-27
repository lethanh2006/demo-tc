import {
  getDonVi,
  postDonVi,
  putDonVi,
  deleteDonVi,
  getAllDonVi,
} from '@/services/QuanLyKhoaHoc/DonVi/donvi';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<QuanLyKhoaHoc.DonVi[]>([]);
  const [record, setRecord] = useState<QuanLyKhoaHoc.DonVi>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getDonViModel = async () => {
    setLoading(true);
    const response = await getDonVi({ page, limit, condition });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getAllDonViModel = async () => {
    setLoading(true);
    const response = await getAllDonVi();
    setDanhSach(response?.data?.data ?? []);
    setLoading(false);
  };
  const postDonViModel = async (payload: QuanLyKhoaHoc.DonVi) => {
    setLoading(true);
    await postDonVi(payload);
    message.success('Thêm thành công');
    getDonViModel();
    setLoading(false);
    setVisibleForm(false);
  };

  const putDonViModel = async (payload: { idDonVi: string; data: QuanLyKhoaHoc.DonVi }) => {
    setLoading(true);
    await putDonVi(payload);
    message.success('Sửa thành công');
    getDonViModel();
    setLoading(false);
    setVisibleForm(false);
  };

  const deleteDonViModel = async (idDonVi: string) => {
    setLoading(true);
    await deleteDonVi(idDonVi);
    message.success('Xóa thành công');
    getDonViModel();
    setLoading(false);
  };

  return {
    getAllDonViModel,
    deleteDonViModel,
    putDonViModel,
    postDonViModel,
    getDonViModel,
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
