import type { EMaDoiTuongApDung } from '../../constant';
import type { KhoanThu } from '../KhoanThu/typings';

declare module MucThu {
  export interface Record {
    _id: string;
    currency: string; //'string';
    unitAmount: number; // 0;
    name: string; //'string';
    code: string; //'string';
    ma: string;
    product: string;
    khoanThu: KhoanThu.Record[]; // {};
    active: boolean; // true;
    loc: {
      [EMaDoiTuongApDung]: any;
    };
    thang?: number;
    quy?: number;
    nam?: number;
    hocKy?: string;
    namHoc?: string;
    metadata?: any;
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
