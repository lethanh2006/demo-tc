import type { EDinhKy, ELoaiXuatHoaDon, EMaDoiTuongApDung } from '../../constant';

declare module KhoanThu {
  export interface Record {
    _id: string;
    ma: string;
    ten: string;
    dinhKy?: EDinhKy | null;
    thuTheoDot: boolean;
    loaiTinhThue: EMaLoaiTinhThueKhoanThu;
    mucThue?: number;
    donViKhoanThu?: string;
    xuatHoaDon: ELoaiXuatHoaDon;
    nguonthuId: string;
    nguonThu: NguonThu.Record;
    thuocTinhLoc: EMaDoiTuongApDung[];
  }
}
