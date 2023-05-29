import type { EMaDoiTuongApDung } from '../../constant';
import type { KhoanThu } from '../KhoanThu/typings';

declare module MucThu {
  export interface Record {
    _id: string;
    donViTienTe: string; //'string';
    donGia: number; // 0;
    ten: string; //'string';
    ma: string; //'string';
    // nguonThu: NguonThu.Record;
    khoanThuId: string;
    khoanThu: KhoanThu.Record; // {};
    kichHoat: boolean; // true;
    loc: {
      [EMaDoiTuongApDung]: any;
    };
    thang?: number;
    quy?: number;
    nam?: number;
    hocKy?: string;
    namHoc?: string;
  }

  export interface IDataImport {
    dataInsert: Record[];
    danhSachLoi: {
      dong: number;
      loi: string[];
    }[];
    success: boolean;
  }
}
