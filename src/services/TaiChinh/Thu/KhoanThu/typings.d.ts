import type { EDinhKy, EMaDoiTuongApDung } from '../../constant';

declare module KhoanThu {
  export interface Record {
    _id: string;
    ma: string;
    ten: string;
    dinhKy?: EDinhKy;
    thuTheoDot: boolean;
    nguonThu: NguonThu.Record;
    thuocTinhLoc: EMaDoiTuongApDung[];
  }
}
