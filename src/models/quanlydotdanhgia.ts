import {
  getAllDotDanhGia,
  postDotDanhGia,
  putDotDanhGia,
  delDotDanhGia,
  kichHoatDotDanhGia,
} from '@/services/QuanLyDotDanhGia/quanlydotdanhgia';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<QuanLyDotDanhGia.Record[]>([]);
  const [record, setRecord] = useState<QuanLyDotDanhGia.Record | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);
  const [position, setPosition] = useState<number>(0);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);
  const [condition, setCondition] = useState<any>({});
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const getAllDotDanhGiaModel = async () => {
    setLoading(true);
    const response = await getAllDotDanhGia({
      page,
      limit,
      condition,
      sort: { _id: -1 },
    });
    setTotal(response?.data?.data?.total ?? 0);
    setDanhSach(response?.data?.data?.result ?? []);
    setRecord(response?.data?.data?.result?.[0] ?? {});
    setLoading(false);
  };

  const postDotDanhGiaModel = async (payload: QuanLyDotDanhGia.Record) => {
    setLoading(true);
    await postDotDanhGia(payload);
    message.success('Thêm thành công');
    setVisibleForm(false);
    getAllDotDanhGiaModel();
  };

  const putDotDanhGiaModel = async (payload: {
    data: QuanLyDotDanhGia.Record;
    idDotDanhGia?: number;
  }) => {
    if (!payload.idDotDanhGia) return;
    setLoading(true);
    await putDotDanhGia(payload);
    message.success('Sửa thành công');
    setVisibleForm(false);
    getAllDotDanhGiaModel();
  };

  const kichHoatDotDanhGiaModel = async (idDotDanhGia?: string, val: boolean) => {
    if (!idDotDanhGia) return;
    setLoading(true);
    await kichHoatDotDanhGia(idDotDanhGia, val);
    if (val) {
      message.success('Kích hoạt thành công');
    } else {
      message.success('Tắt kích hoạt thành công');
    }
    getAllDotDanhGiaModel();
  };

  const delDotDanhGiaModel = async (idDotDanhGia: string) => {
    if (!idDotDanhGia) return;
    setLoading(true);
    await delDotDanhGia(idDotDanhGia);
    message.success('Xóa thành công');
    getAllDotDanhGiaModel();
  };

  return {
    position,
    setPosition,
    postDotDanhGiaModel,
    delDotDanhGiaModel,
    putDotDanhGiaModel,
    getAllDotDanhGiaModel,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    danhSach,
    setDanhSach,
    record,
    setRecord,
    loading,
    setLoading,
    expandedKeys,
    setExpandedKeys,
    page,
    limit,
    total,
    condition,
    setPage,
    setLimit,
    setCondition,
    filterInfo,
    setFilterInfo,
    kichHoatDotDanhGiaModel,
  };
};
