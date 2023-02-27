import useInitModel from '@/hooks/useInitModel';
import { exportQuyetDinhGiao } from '@/services/QuanLyKhoaHocV2/QuyetDinhGiao/quyetdinhgiao';
import { giaoQuyetDinh } from '@/services/QuanLyKhoaHocV2/QuyetDinhGiao/quyetdinhgiao';
import type { QuyetDinhGiao } from '@/services/QuanLyKhoaHocV2/QuyetDinhGiao/typings';
import { message } from 'antd';
import FileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
  const [record, setRecord] = useState<QuyetDinhGiao.Record>();
  const [danhSach, setDanhSach] = useState<QuyetDinhGiao.Record[]>([]);
  const objInitModel = useInitModel(
    'de-tai-khcn/quyet-dinh-giao',
    'condition',
    setDanhSach,
    setRecord,
  );

  const { setLoading } = objInitModel;

  const giaoQuyetDinhModel = async (idQuyetDinh: string, getData: any) => {
    if (!idQuyetDinh) return;
    setLoading(true);
    await giaoQuyetDinh(idQuyetDinh);
    message.success('Giao quyết định thành công');
    getData();
  };

  const exportQuyetDinhGiaoModel = async (
    idQuyetDinh: string,
    tenDonVi: string,
    maDonVi: string,
  ) => {
    if (!idQuyetDinh) return;
    setLoading(true);
    const res = await exportQuyetDinhGiao(idQuyetDinh);
    FileDownload(res.data, `QuyetDinhGiao_${tenDonVi}_${maDonVi}_${tenDonVi}.docx`);
    setLoading(false);
  };

  return {
    exportQuyetDinhGiaoModel,
    giaoQuyetDinhModel,
    record,
    setRecord,
    danhSach,
    setDanhSach,
    ...objInitModel,
  };
};
