import { ECsvc, ETrangThaiDonVps } from '@/utils/constants';
import { message } from 'antd';
import {
  getCsvcTheoLoai,
  postCsvc,
  getThongTinMuonXe,
  getMeThongTinMuonXe,
  putTrangThaiDonMuonXe,
  putMeHuyMuonXe,
} from '@/services/VanPhongSo/vanphongso';
import { VanphongsoCsvc } from '@/services/VanPhongSo/typings';
import { useState } from 'react';

export default () => {
  const [danhSach, setDanhSach] = useState<VanphongsoCsvc.XeRecord[]>([]);
  const [danhSachDon, setDanhSachDon] = useState<VanphongsoCsvc.DonPhongHopRecord[]>([]);
  const [record, setRecord] = useState<VanphongsoCsvc.XeRecord>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  const getXeCongModel = async (loaiCsvc: ECsvc.XE) => {
    setLoading(true);
    const response = await getCsvcTheoLoai({ loaiCsvc, page, limit, condition });
    setDanhSach(response?.data?.data ?? []);
    setTotal(response?.data?.data?.length ?? 0);
    setLoading(false);
  };

  const postXeCongModel = async (payload: any) => {
    setLoading(true);
    try {
      await postCsvc(payload);
      message.success('Tạo thành công!');
    } catch (err) {
      setLoading(false);
    }
    setLoading(false);
  };

  const thongTinMuonXeModel = async () => {
    setLoading(true);
    const response = await getThongTinMuonXe({ page, limit, condition });
    setDanhSachDon(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const getMeThongTinMuonXeModel = async () => {
    setLoading(true);
    const response = await getMeThongTinMuonXe({ page, limit, condition });
    setDanhSachDon(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const putTrangThaiDonMuonXeModel = async (payload: {
    trangThai: ETrangThaiDonVps;
    id: string;
  }) => {
    if (!payload?.id) return;
    setLoading(true);
    try {
      await putTrangThaiDonMuonXe(payload);
      thongTinMuonXeModel();
      message.success('Thành công!');
    } catch (err) {
      setLoading(false);
    }
    setLoading(false);
  };

  const putMeHuyMuonXeModel = async (payload: { trangThai: ETrangThaiDonVps; id: string }) => {
    setLoading(true);
    try {
      await putMeHuyMuonXe(payload);
      getMeThongTinMuonXeModel();
      message.success('Thành công!');
    } catch (err) {
      message.error('Không thể hủy đơn!');
      setLoading(false);
    }
    setLoading(false);
  };

  return {
    getXeCongModel,
    postXeCongModel,
    thongTinMuonXeModel,
    putTrangThaiDonMuonXeModel,
    getMeThongTinMuonXeModel,
    putMeHuyMuonXeModel,
    danhSach,
    danhSachDon,
    record,
    setRecord,
    loading,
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
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
  };
};
