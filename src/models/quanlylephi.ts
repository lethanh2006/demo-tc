import {
  getProductPageable,
  // getProductCount,
  // getProductCode,
  // getProductById,
  postProduct,
  putProductArchive,
  putProductUnArchive,
} from '@/services/QuanLyLePhi/Product';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<QuanLyLePhi.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<QuanLyLePhi.Record>();
  const [recordProduct, setRecordProduct] = useState<QuanLyLePhi.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(20);

  const getProductPageableModel = async () => {
    setLoading(true);
    const response = await getProductPageable({ page, limit });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  // const getProductByIdModel = async (id: string) => {
  //   setLoading(true);
  //   const response = await getProductById(id);
  //   setDanhSach(response?.data?.data?.prices ?? []);
  //   setProductPrices(response?.data?.data?.prices ?? []);
  //   setLoading(false);
  // };

  const postProductModel = async (payload: any) => {
    setLoading(true);
    const response = await postProduct(payload);
    if (response?.status === 201) {
      message.success('Tạo thành công!');
    }
    getProductPageableModel();
    setLoading(false);
  };

  const putProductArchiveModel = async (productId: string) => {
    setLoading(true);
    const response = await putProductArchive(productId);
    if (response?.status === 200) {
      message.success('Bỏ kích hoạt thành công!');
    }
    getProductPageableModel();
    setLoading(false);
  };

  const putProductUnArchiveModel = async (productId: string) => {
    setLoading(true);
    const response = await putProductUnArchive(productId);
    if (response?.status === 200) {
      message.success('Kích hoạt thành công!');
    }
    getProductPageableModel();

    setLoading(false);
  };

  return {
    getProductPageableModel,
    // getProductByIdModel,
    postProductModel,
    putProductArchiveModel,
    putProductUnArchiveModel,
    danhSach,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    record,
    setRecord,
    recordProduct,
    setRecordProduct,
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
