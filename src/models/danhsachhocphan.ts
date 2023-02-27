import { useState } from 'react';
import {
  getDanhSachHocPhan,
  getDanhSachMon,
  getDanhSachMon2,
} from '@/services/Danhsachhocphan/danhsachocphan';
export interface Course {
  hinh_thuc_dao_tao_id: any;
  id: number;
  is_ky_chinh: boolean;
  ma_ky_nam_hoc: string;
  nam_hoc_id: any;
  soThuTu: number;
  ten_ky_nam_hoc: string;
  thoi_gian_bat_dau: string;
  thoi_gian_ket_thuc: string;
}
export interface Term {
  id: number;
  loai_hoc_phan: boolean;
  ma_hoc_phan_moi: string;
  so_tin_chi: number;
  ten_hoc_phan: string;
  tom_tat_noi_dung: boolean;
}
export default () => {
  const [courses, setCourses] = useState<Course[]>(
    localStorage.getItem('subjects') ? JSON.parse(localStorage.getItem('courses') as string) : [],
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [listTerm, setListTerm] = useState<Term[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [danhSach, setDanhSach] = useState<IXemCaThi.Record[]>([]);
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [condition, setCondition] = useState<any>({});
  const [record, setRecord] = useState<IXemCaThi.Record>();
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [phamVi, setPhamVi] = useState<'Tất cả' | 'Hình thức đào tạo'>('Tất cả');
  const getCoursesData = async (idHinhThuc: number) => {
    const res = await getDanhSachHocPhan(idHinhThuc);
    if (res) {
      setCourses(res?.data?.data);
      localStorage.setItem('courses', JSON.stringify(res?.data?.data));
    }
  };
  const getDanhSachMonData = async () => {
    setLoading(true);
    const res = await getDanhSachMon(condition);
    if (res) {
      setListTerm(res?.data?.data);
      setDanhSach(res?.data?.data ?? []);
      setTotal(res?.data?.data.length ?? 0);
    }
    setLoading(false);
  };
  const getDanhSachMonData2 = async () => {
    setLoading(true);
    const res = await getDanhSachMon2(condition);
    if (res) {
      setDanhSach(res?.data?.data ?? []);
      setTotal(res?.data?.data.length ?? 0);
    }
    setLoading(false);
  };
  return {
    courses,
    setCourses,
    getCoursesData,
    loading,
    setLoading,
    getDanhSachMonData,
    listTerm,
    setListTerm,
    total,
    page,
    limit,
    setTotal,
    setPage,
    setLimit,
    phamVi,
    setPhamVi,
    danhSach,
    setDanhSach,
    filterInfo,
    setFilterInfo,
    condition,
    setCondition,
    record,
    setRecord,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    getDanhSachMonData2,
  };
};
