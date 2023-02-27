import { message } from 'antd';
import {
  getPricePageable,
  // getPriceById,
  postPrice,
  putPriceArchive,
  putPriceUnArchive,
} from '@/services/QuanLyGiaDichVu/QuanLyGia';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<IGiaDichVu.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<IGiaDichVu.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(20);

  const getPricePageableModel = async (productId: string) => {
    setLoading(true);
    const response = await getPricePageable({
      page,
      limit,
      cond: { ...condition, product: productId },
    });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };
  // const getPriceByIdModel = async (id: string) => {
  //   setLoading(true);
  //   const response = await getPriceById(id, { page, limit, condition });
  //   console.log(response, 'res get theo id');
  //   setLoading(false);
  // };

  const postPriceModel = async (payload: any) => {
    setLoading(true);
    const response = await postPrice(payload);
    if (response?.status === 201) {
      message.success('Tạo thành công!');
    }
    setVisibleForm(false);
    setLoading(false);
  };

  const putPriceArchiveModel = async (id: string) => {
    setLoading(true);
    const response = await putPriceArchive(id);
    if (response?.status === 200) {
      message.success('Bỏ kích hoạt thành công!');
    }
    setLoading(false);
  };
  const putPriceUnArchiveModel = async (id: string) => {
    setLoading(true);
    const response = await putPriceUnArchive(id);
    if (response?.status === 200) {
      message.success('Kích hoạt thành công!');
    }
    setLoading(false);
  };

  return {
    getPricePageableModel,
    postPriceModel,
    // getPriceByIdModel,
    putPriceArchiveModel,
    putPriceUnArchiveModel,
    danhSach,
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
    visible,
    setVisible,
    total,
    setTotal,
    page,
    setPage,
    limit,
    setLimit,
  };
};
