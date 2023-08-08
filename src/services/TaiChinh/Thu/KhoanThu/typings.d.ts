import type { EDinhKy, ELoaiXuatHoaDon, EMaDoiTuongApDung } from '../../constant';

declare module KhoanThu {
  export interface Record {
    _id: string;
    code: string;
    name: string;
    dinhKy?: EDinhKy | null;
    thuTheoDot: boolean;
    loaiTinhThue: EMaLoaiTinhThueKhoanThu;
    mucThue?: number;
    unitLabel?: string;
    xuatHoaDon: ELoaiXuatHoaDon;
    nguonThu: string;
    nguonThuChiTiet: NguonThu.Record[];
    thuocTinhLoc: EMaDoiTuongApDung[];
    metaData: any;
    active: boolean;
  }
}
