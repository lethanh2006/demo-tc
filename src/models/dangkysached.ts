import {
  getDangKySachEdPageable,
  getMyDangKySachEd,
  getExportDangKySachEd,
  getDangKySachPrice,
  postDangKySachEd,
  putDangKySachEd,
  putKhoaDotThanhToan,
  deleteDangKySachEd,
} from '@/services/QuanLySachEd/DangKyEd';

import { message } from 'antd';
import { useState } from 'react';
import downloadFile from 'js-file-download';

export default () => {
  const [danhSach, setDanhSach] = useState<DangKySachEd.Record[]>([]);
  const [donDangKy, setDonDangKy] = useState<DangKySachEd.Record>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<DangKySachEd.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getDangKySachEdPageableModel = async (idDot: string) => {
    setLoading(true);
    const response = await getDangKySachEdPageable({
      page,
      limit,
      condition: { ...condition, dotDangKy: idDot },
    });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getMyDangKySachEdModel = async (id: string) => {
    setLoading(true);
    const response = await getMyDangKySachEd(id);
    setDonDangKy(response?.data?.data ?? {});
    setLoading(false);
  };

  const getExportDangKySachEdModel = async (idDotDangKy: string) => {
    setLoading(false);
    const response = await getExportDangKySachEd(idDotDangKy);
    downloadFile(response?.data, 'danh-sach-don-ed.xlsx');
    setLoading(false);
  };

  const getDangKySachPriceModel = async (type: string) => {
    setLoading(true);
    const response = await getDangKySachPrice(type);
    setLoading(false);
    return response?.data?.data?.unitAmount ?? 0;
  };

  const postDangKySachEdModel = async (payload: any) => {
    setLoading(true);
    try {
      const response = await postDangKySachEd(payload);
      if (response.status == 201) {
        message.success('Tạo đơn thành công!');
      }
    } catch (error) {
      setVisibleForm(false);
    }
    setVisibleForm(false);
    setLoading(false);
  };

  const putDangKySachEdModel = async (id: string, payload: DangKySachEd.PutRecord) => {
    setLoading(true);
    const response = await putDangKySachEd(id, payload);
    if (response?.status === 200) {
      message.success('Cập nhật thành công!');
    }
    setVisibleForm(false);
    setLoading(false);
  };

  const deleteDangKySachEdModel = async (id: string) => {
    setLoading(true);
    try {
      await deleteDangKySachEd(id);
      message.success('Xóa thành công!');
    } catch (err) {
      setLoading(false);
    }
    setLoading(false);
  };

  return {
    getDangKySachEdPageableModel,
    getExportDangKySachEdModel,
    getMyDangKySachEdModel,
    getDangKySachPriceModel,
    postDangKySachEdModel,
    putDangKySachEdModel,
    deleteDangKySachEdModel,
    danhSach,
    donDangKy,
    limit,
    record,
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
    setRecord,
  };
};
