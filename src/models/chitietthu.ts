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
  const objInit = useInitModel<ChiTietThu.Record>('chi-tiet-thu');
  const { setLoading, setVisibleForm, formSubmiting, setFormSubmiting } = objInit;
  const [dataImport, setDataImport] = useState<ChiTietThu.IDataImport>();

  const putThanhToanThuModel = async (
    payload: { maChiTietThu: string; transactionDate: string; amountPaid: number },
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

  const importChiTietThuModel = async (dot: string, file: any) => {
    if (formSubmiting) return;
    setFormSubmiting(true);
    try {
      const res = await importChiTietThu(dot, file);
      setDataImport(res.data?.data);
      message.success('Đã xử lý dữ liệu');
      return res.data?.data;
    } catch (err) {
      return Promise.reject(err);
    } finally {
      setFormSubmiting(false);
    }
  };

  return {
    putThanhToanThuModel,
    deleteChiTietThuModel,
    importChiTietThuModel,
    dataImport,
    setDataImport,
    ...objInit,
  };
};
