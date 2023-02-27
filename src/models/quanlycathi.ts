import type { DataImportExcel } from '@/services/CaThi/cathi';
import {
  createCathi,
  createCauTrucDe,
  createDeThi,
  deleteCaThi,
  exportDiem,
  getAllLogs,
  getCauHoi,
  getDanhSachGiaoVien,
  getDiem,
  getLopSinhVien,
  getMaMon,
  getStatusCaThi,
  getTemplateCaThi,
  getTemplateCauHoi,
  importExcelCaThi,
  updateCaThi,
} from '@/services/CaThi/cathi';
import { message } from 'antd';
import FileDownload from 'js-file-download';
import { useState } from 'react';

export interface dataReqCaThi {
  maMonHoc?: string;
  maKyHoc?: string;
  loaiDeThi?: string;
  custom?: string;
  cond?: string;
  select?: string;
  sort?: string;
  order?: string;
  page?: string;
  limit?: string;
}
export interface dataReqTaoCauTrucDe {
  cauTrucDe: CauTrucDe[];
  listIdCathi: string[];
}
export interface dataReqCreateCaThi {
  tenDe: string;
  maMonHoc: string;
  maKyHoc: string;
  loaiDeThi: string;
  ngayGioThi: any;
  ngayGioThiKetThuc: any;
  phongThi: string;
  listLopThi: {
    maLopThi: string;
  }[];
  listSinhVienThi: {
    maSv: string;
  }[];
  cauTrucDe: {
    khoiKienThuc: string;
    soLuongCauHoi: number;
    mucDoKho: string;
  }[];
  loaiGiamSat?: string[];
  isAllLop: boolean;
}

export interface NoiDungDe {
  loaiCauHoi: string;
  tepDinhKem: string[];
  _id: string;
  maMonHoc: string;
  khoiKienThuc: string;
  doKho: string;
  noiDung: {
    isRequired: boolean;
    _id: string;
    loai: 1;
    cauHoi: string;
    audio: string;
    image: string;
    video: string;
    cauTraLoi: {
      luaChon: string;
      isKhac: boolean;
      isCorrect: boolean;
      isTraLoi: boolean;
      cauTraLoi: string;
    }[];

    moTa: string;
  };
  moTa: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
export interface dataResCaThi {
  loaiDeThi: string;
  loaiGiamSat: string[];
  isAllLop: boolean;
  _id: string;
  tenDe: string;
  maMonHoc: string;
  maKyHoc: string;
  ngayGioThi: string;
  ngayGioThiKetThuc: string;
  listLopThi: {
    _id: string;
    maLopThi: string;
  }[];
  phongThi: string;
  listSinhVienThi: SinhVien[];
  listGiamThiCoiThi: any[];
  cauTrucDe: {
    khoiKienThuc: string;
    soLuongCauHoi: 1;
    mucDoKho: string;
  }[];
  trangThai: string;
  idNguoiTao: string;
  noiDungDe: NoiDungDe[];
  createdAt: string;
  updatedAt: string;
  tenHocPhan: string;
  __v: 0;
  nguoiTao: {
    _id: string;
    username: string;
  };
  id: string;
}
export interface MaMon {
  id: number;
  ten_hoc_phan: string;
  loai_hoc_phan: boolean;
  ma_hoc_phan_moi: string;
  so_tin_chi: number;
  tom_tat_noi_dung: boolean;
}
export interface SinhVien {
  id: number;
  ma_dinh_danh: string;
  name: string;
}
export interface ListLopHoc {
  id: number;
  ten_lop_tin_chi: string;
  ma_lop: string;
  sinh_vien_list: SinhVien[];
}
export interface CauTrucDe {
  id: number;
  khoiKienThuc: string;
  mucDoKho: string;
  soLuongCauHoi: number;
}
export interface DataStatusCaThi {
  sinhVien: string;
  maDinhDanh: string;
  vaoThi: boolean;
  logAction: string[];
  daNopBai: boolean;
  listAnh: string[];
}
export interface DataLogs {
  info: {
    maDinhDanh: string;
    hoTen: string;
  };
  log: string;
  thoiGian: string;
}
export interface DataDiemThi {
  createdAt: '2022-07-15T10:32:12.195Z';
  hoTen: 'Trần Thị Ngọc Anh';
  maDe: 7;
  maLopThi: '';
  ma_dinh_danh: 'B21DVCN017';
  nganHangDeId: '62d1207f81fd2eba42b98b5b';
  soCauChuaCham: 0;
  soCauDung: 0;
  soCauSai: 5;
  tongSoCau: 3;
  trangThai: 'Đã chấm';
  updatedAt: '2022-07-15T10:32:12.195Z';
  __v: 0;
  _id: '62d1422cd2266d10d680d989';
}
export default () => {
  const [listCaThi, setListCaThi] = useState<dataResCaThi[]>([]);
  const [listMaMon, setListMaMon] = useState<MaMon[]>(
    localStorage.getItem('subjects') ? JSON.parse(localStorage.getItem('subjects') as string) : [],
  );
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [condition, setCondition] = useState<any>({});
  const [totalListCaThi, setTotalListCaThi] = useState<number>(0);
  const [listLopHoc, setListLopHoc] = useState<ListLopHoc[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [listCauTrucDe, setListCauTrucDe] = useState<CauTrucDe[]>([]);
  const [dataListStatusCaThi, setDataStatusCaThi] = useState<DataStatusCaThi[]>([]);
  const [dataAllLogs, setDataAllLogs] = useState<DataLogs[]>([]);
  const [dataDiemThi, setDataDiemThi] = useState<DataDiemThi[]>([]);
  const [loadingGiamThi, setLoadingGiamThi] = useState<boolean>(false);
  const [listGiaoVien, setListGiaoVien] = useState<any[]>([]);
  const [dataDeThi, setDataDeThi] = useState<any>();
  const [danhSach, setDanhSach] = useState<any[]>();
  const [filterInfo, setFilterInfo] = useState<any>({});
  const [record, setRecord] = useState<IXemCaThi.Record>();
  const [loading, setLoading] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const getCaThiModel = async (data: dataReqCaThi) => {
    setIsLoading(true);
    const res = await getCauHoi(data, condition);
    console.log('resssss', res);
    if (res) {
      setListCaThi(res?.data?.data?.result);
      setTotalListCaThi(res?.data?.data?.total);
      setTotal(res?.data?.data?.total);
    }
    setIsLoading(false);
  };
  const createCaThi = async (data: dataReqCreateCaThi) => {
    const res = await createCathi(data);
    if (res) {
      if (res.status < 400) {
        setIsLoading(false);
        message.success('Tạo ca thi thành công');
      }
    }
    setIsLoading(false);
  };
  const getMaMonModel = async () => {
    const res = await getMaMon({ condition: undefined });
    if (res) {
      setListMaMon(res?.data?.data);
      setIsLoading(false);
      localStorage.setItem('subjects', JSON.stringify(res?.data?.data));
    }
  };
  const getLopSinhVienModel = async (data: {
    condition: { ma_ky_hoc: string; ma_hoc_phan: string };
  }) => {
    const res = await getLopSinhVien(data);
    if (res) {
      setListLopHoc(res?.data?.data);
      setIsLoading(false);
    }
  };
  const getDiemModel = async (data: { cond: { nganHangDeId: string; ma_dinh_danh: string } }) => {
    const res = await getDiem(data);
    if (res) {
      setDataDiemThi(res?.data?.data?.data);
      setIsLoading(false);
    }
  };
  const createCauTrucDeModel = async (data: dataReqTaoCauTrucDe) => {
    const res = await createCauTrucDe(data);
    if (res) {
      if (res.status === 200) {
        setIsLoading(false);
        message.success('Thêm cấu trúc đề thành công');
      } else {
        setIsLoading(false);
        message.error('Đã có lỗi xảy ra');
      }
    }
  };
  const createDeThiModel = async (data: string[]) => {
    const res = await createDeThi(data);
    if (res) {
      if (res.status === 200) {
        setIsLoading(false);
        setDataDeThi(res?.data?.data?.[0] ?? {});
        message.success('Tạo đề thành công');
      } else {
        setIsLoading(false);
        message.error('Đã có lỗi xảy ra');
      }
    }
  };
  const deleteCaThiModel = async (idLichThi: string[]) => {
    const res = await deleteCaThi(idLichThi);
    if (res) {
      if (res.status === 200) {
        setIsLoading(false);
        const arr = listCaThi.filter((item) => {
          return !idLichThi.includes(item.id);
        });
        setListCaThi(arr);
        message.success('Xóa thành công');
      } else {
        setIsLoading(false);
        message.error('Đã có lỗi xảy ra');
      }
    }
  };
  const updateCaThiModel = async (idCaThi: string, data: dataReqCreateCaThi) => {
    const res = await updateCaThi(idCaThi, data);
    if (res) {
      if (res.status === 200) {
        setIsLoading(false);
        message.success('Sửa ca thi thành công');
      } else {
        setIsLoading(false);
        message.error('Đã có lỗi xảy ra');
      }
    }
  };
  const getListStatusCaThi = async (idCaThi: string) => {
    const res = await getStatusCaThi(idCaThi);
    if (res) {
      if (res.status === 200) {
        setDataStatusCaThi(res?.data?.data);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const getAllLogsModel = async (idCaThi: string) => {
    const res = await getAllLogs(idCaThi);
    if (res) {
      if (res.status === 200) {
        setDataAllLogs(res?.data?.data);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const importExcelModal = async (data: DataImportExcel) => {
    const res = await importExcelCaThi(data);
    if (res) {
      if (res.status === 200) {
        message.success('Import thành công');
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const exportDiemThi = async (idCaThi: string) => {
    const res = await exportDiem(idCaThi);
    if (res) {
      if (res.status === 200) {
        // setLinkExport(res?.data)
        FileDownload(res.data, `Diem-${idCaThi}.xlsx`);
        message.success('Export thành công');
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const getTemplateCaThiModel = async () => {
    const res = await getTemplateCaThi();
    if (res) {
      if (res.status === 200) {
        // setLinkExport(res?.data)
        FileDownload(res.data, `Template ca thi.xlsx`);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const getTemplateNganHang = async () => {
    const res = await getTemplateCauHoi();
    if (res) {
      if (res.status === 200) {
        // setLinkExport(res?.data)
        FileDownload(res.data, `Template ngan hang.xlsx`);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    }
  };
  const getDanhSachGiaoVienModel = async (name?: string, ma_dinh_danh?: string) => {
    setLoadingGiamThi(true);
    const res = await getDanhSachGiaoVien({
      page,
      limit: 2000,
      condition: { name: name, ma_dinh_danh: ma_dinh_danh },
    });
    if (res) {
      setListGiaoVien(res?.data?.data?.result ?? []);
    }
    setLoadingGiamThi(false);
  };
  return {
    getCaThiModel,
    listCaThi,
    createCaThi,
    getMaMonModel,
    listMaMon,
    getLopSinhVienModel,
    listLopHoc,
    setListLopHoc,
    setListCauTrucDe,
    listCauTrucDe,
    createCauTrucDeModel,
    setListCaThi,
    createDeThiModel,
    totalListCaThi,
    isLoading,
    setIsLoading,
    deleteCaThiModel,
    updateCaThiModel,
    getListStatusCaThi,
    dataListStatusCaThi,
    dataAllLogs,
    setDataAllLogs,
    getAllLogsModel,
    total,
    page,
    limit,
    setTotal,
    setPage,
    setLimit,
    importExcelModal,
    getDiemModel,
    dataDiemThi,
    exportDiemThi,
    getTemplateCaThiModel,
    loadingGiamThi,
    getDanhSachGiaoVienModel,
    getTemplateNganHang,
    listGiaoVien,
    condition,
    setCondition,
    dataDeThi,
    setDataDeThi,
    filterInfo,
    setFilterInfo,
    record,
    setRecord,
    loading,
    setLoading,
    edit,
    setEdit,
    visibleForm,
    setVisibleForm,
    danhSach,setDanhSach
  };
};
