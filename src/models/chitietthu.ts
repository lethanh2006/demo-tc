import useInitModel from '@/hooks/useInitModel';
import {
  deleteChiTietThu,
  importChiTietThu,
  putThanhToanThu,
} from '@/services/TaiChinh/Thu/ChiTietThu/chitietthu';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<ChiTietThu.Record>();
  const [danhSach, setDanhSach] = useState<ChiTietThu.Record[]>();
  const objInit = useInitModel('chi-tiet-thu', 'condition', setDanhSach, setRecord);
  const { setLoading, setVisibleForm } = objInit;

  const putThanhToanThuModel = async (
    payload: { maChiTietThu: string; thoiGianThucHien: string; soTien: number },
    setVisible?: boolean,
  ) => {
    try {
      setLoading(true);
      const res = await putThanhToanThu(payload);
      message.success('Lưu thành công');

      if (setVisible !== false) setVisibleForm(false);
      return res.data;
    } catch (err) {
      return Promise.reject(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteChiTietThuModel = async (ma: string) => {
    try {
      setLoading(true);
      await deleteChiTietThu(ma);
      message.success('Xóa thành công');
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  const importChiTietThuModel = async (dot: number, file: any) => {
    try {
      setLoading(true);
      await importChiTietThu(dot, file);
      message.success('Import thành công');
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
    putThanhToanThuModel,
    deleteChiTietThuModel,
    importChiTietThuModel,
    ...objInit,
  };
};
