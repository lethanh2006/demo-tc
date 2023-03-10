import useInitModel from '@/hooks/useInitModel';
import { deleteChiTietChi, putChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/chitietchi';
import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<ChiTietChi.Record>();
  const [danhSach, setDanhSach] = useState<ChiTietChi.Record[]>();
  const objInit = useInitModel('chi-tiet-chi', 'condition', setDanhSach, setRecord);
  const { setLoading, setVisibleForm } = objInit;

  const putChiTietChiModel = async (ma: string, payload: any, setVisible?: boolean) => {
    try {
      setLoading(true);
      const res = await putChiTietChi(ma, payload);
      message.success('Lưu thành công');

      if (setVisible !== false) setVisibleForm(false);
      return res.data;
    } catch (err) {
      return Promise.reject(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteChiTietChiModel = async (ma: string) => {
    try {
      setLoading(true);
      await deleteChiTietChi(ma);
      message.success('Xóa thành công');
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  return {
    record,
    setRecord,
    danhSach,
    setDanhSach,
    putChiTietChiModel,
    deleteChiTietChiModel,
    ...objInit,
  };
};
