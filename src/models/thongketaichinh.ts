import { getThongKeThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<ThongKeTaiChinh.IRecord>();
  const [loading, setLoading] = useState<boolean>(false);

  const getThongKeThuModel = async (params: ThongKeTaiChinh.TFilterBaoCaoThu) => {
    setLoading(true);
    try {
      const res = await getThongKeThu(params);
      setRecord(res.data?.data);
      return res.data?.data;
    } catch (e) {
      return Promise.reject(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    setLoading,
    record,
    getThongKeThuModel,
  };
};
