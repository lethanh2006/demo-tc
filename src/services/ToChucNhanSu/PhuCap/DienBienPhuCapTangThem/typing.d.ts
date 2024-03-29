import { type LoaiPhuCapTangThem } from '@/services/DanhMuc/LoaiPhuCapTangThem/typing';

declare module DienBienPhuCapTangThem {
  export interface IRecord {
    change?: boolean | Record<string, any> | null;
    _id: string;
    thongTinNhanSuId: string;
    idGoc: string;
    loaiPhuCapTangThemId: string;
    loaiPhuCapTangThem?: LoaiPhuCapTangThem.IRecord;
    mucPhuCapTangThem?: LoaiPhuCapTangThem.IRecordMucPhuCapTangThem | null;
    mucPhuCapTangThemId: string | null;
    mucHuong: number;
    heSo: number;
    tuNgay: string;
    denNgay: string;
    phuCapTangThemTinhBHXH: boolean;
    fileDinhKem: string | null;
    daXetDuyet: boolean;
    isHoiDongXetDuyet: boolean;
    denNgayBackUp: string;
  }
}
