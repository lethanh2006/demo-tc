import {
  adminGetPageable,
  adminTraLoiThacMac,
  getDanhSachHocPhan,
  sinhVienGetPageable,
  sinhVienPostThacMacDiem,
} from '@/services/ThacMacDiem/thacmacdiem';
import type { ThacMacDiem } from '@/services/ThacMacDiem/typings';
import { message } from 'antd';
import { useState } from 'react';
import { Course } from '@/models/danhsachhocphan';
import { getMaMon } from '@/services/CaThi/cathi';
import { MaMon } from '@/models/quanlycathi';

export default () => {
  const [danhSach, setDanhSach] = useState<ThacMacDiem.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<ThacMacDiem.Record>({} as ThacMacDiem.Record);
  const [loading, setLoading] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [daTraLoi, setDaTraLoi] = useState<boolean>(false);
  const [phamVi, setPhamVi] = useState<'Tất cả' | 'Hình thức đào tạo'>('Tất cả');
  const [courses, setCourses] = useState<Course[]>(
    localStorage.getItem('coursesThacMac')
      ? JSON.parse(localStorage.getItem('coursesThacMac') as string)
      : [],
  );
  const [listMaMon, setListMaMon] = useState<MaMon[]>(
    localStorage.getItem('subjectsThacMac')
      ? JSON.parse(localStorage.getItem('subjects') as string)
      : [],
  );
  const getCoursesData = async (idHinhThuc: number) => {
    setLoading(true)
    const res = await getDanhSachHocPhan(idHinhThuc);
    if (res) {
      const arr = res?.data?.data ?? [];
      setCourses(arr);
      localStorage.setItem('coursesThacMac', JSON.stringify(arr));
    }
    setLoading(false)
  };
  const getMaMonModel = async (idHinhThuc: number, maHocPhan?: string) => {
    const res = await getMaMon({ condition: { idHinhThuc: idHinhThuc, maHocPhan: maHocPhan } });
    if (res) {
      setListMaMon(res?.data?.data);
      localStorage.setItem('subjectsThacMac', JSON.stringify(res?.data?.data));
    }
  };
  const adminGetPageableModel = async () => {
    setLoading(true);
    const response = await adminGetPageable({
      page,
      limit,
      condition: { ...condition, daDuyet: daTraLoi },
      idHinhThuc: condition?.hinhThucDaoTaoId !== -1 ? condition?.hinhThucDaoTaoId : undefined,
    });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const sinhVienGetPageableModel = async () => {
    setLoading(true);
    const response = await sinhVienGetPageable({ page, limit, condition });
    setDanhSach(response?.data?.data?.result ?? []);
    setTotal(response?.data?.data?.total ?? 0);
    setLoading(false);
  };

  const sinhVienPostThacMacModel = async (payload: {
    kyHocId: number;
    hocPhanId: number;
    noiDung: string;
    urlDinhKem: string;
  }) => {
    try {
      setLoading(true);
      await sinhVienPostThacMacDiem(payload);
      message.success('Gửi thành công');
      setVisibleForm(false);
      sinhVienGetPageableModel();
    } catch (err) {
      setLoading(false);
    }
  };

  const adminTraLoiThacMacModel = async (idThacMac: string, payload: { noiDungDuyet: string }) => {
    setLoading(true);
    await adminTraLoiThacMac(idThacMac, payload);
    message.success('Trả lời thành công');
    adminGetPageableModel();
    setVisibleForm(false);
  };

  return {
    adminTraLoiThacMacModel,
    daTraLoi,
    setDaTraLoi,
    sinhVienPostThacMacModel,
    sinhVienGetPageableModel,
    adminGetPageableModel,
    danhSach,
    setLoading,
    setDanhSach,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    record,
    setRecord,
    loading,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    total,
    setTotal,
    page,
    setPage,
    limit,
    setLimit,
    phamVi,
    setPhamVi,
    getCoursesData,
    courses,
    listMaMon,
    getMaMonModel,
  };
};
