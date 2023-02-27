import { message } from 'antd';
import {
  getDotDangKyThiToeic,
  getDotDangKyThiToeicById,
  getDotDangKyThiToeicTheoTime,
  postDotDangKyThiToeic,
  putDotDangKyThiToeic,
  deleteDotDangKyThiToeic,
} from '@/services/QuanLyDotThiToeic/QuanLyDot';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<DangKyDotThiToeic.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<DangKyDotThiToeic.Record>();
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(20);

  const getDotDangKyThiToeicModel = async () => {
    setLoading(true);
    const response = await getDotDangKyThiToeic({ page, limit });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const postDotDangKyThiToeicModel = async (payload: any) => {
    setLoading(true);
    const response = await postDotDangKyThiToeic(payload);
    if (response?.status === 201) {
      message.success('Thành công!');
    }
    getDotDangKyThiToeicModel();
    setLoading(false);
  };

  const putDotDangKyThiToeicModel = async (id: string, payload: any) => {
    setLoading(true);
    const response = await putDotDangKyThiToeic(id, payload);
    if (response?.status === 200) {
      message.success('Thành công!');
    }
    getDotDangKyThiToeicModel();
    setLoading(false);
  };

  const deleteDotDangKyThiToeicModel = async (id: string) => {
    setLoading(true);
    await deleteDotDangKyThiToeic(id);
    message.success('Thành công!');
    getDotDangKyThiToeicModel();
    setLoading(false);
  };
  return {
    getDotDangKyThiToeicModel,
    postDotDangKyThiToeicModel,
    putDotDangKyThiToeicModel,
    deleteDotDangKyThiToeicModel,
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
