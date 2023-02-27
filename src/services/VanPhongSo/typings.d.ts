import { ECsvc, ETrangThaiDonVps } from '@/utils/constants';

declare module VanphongsoCsvc {
  export interface XeRecord {
    _id: string;
    loai: ECsvc.XE;
    info: {
      tenXe: string;
      loaiXe: string;
      ghiChu: string;
    };
  }
  export interface PhongHopRecord {
    _id: string;
    loai: ECsvc.PHONG;
    active: boolean;
    info: {
      tenPhong: string;
      toaNha: string;
      soPhong: string;
      soCho: string;
      ghiChu: string;
    };
  }
  export interface DonPhongHopRecord {
    bienSoXe: string;
    hoTen: string;
    idCoSoVatChat: string;
    idDon: string;
    idNguoiDuyet: string;
    maDinhDanh: string;
    thoiGianBd: string;
    thoiGianKt: string;
    trangThai: ETrangThaiDonVps;
    _id: string;
  }
}
