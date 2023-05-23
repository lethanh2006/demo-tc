import { type EMaDoiTuongApDung, type EMaDoiTuongApDungCanBo } from '../../constant';
import type { KhoanChi } from '../KhoanChi/typings';

declare module MucChi {
  export interface Record {
    _id: string;
    donViTienTe: string; //'string';
    donGia: number; // 0;
    ten: string; //'string';
    ma: string; //'string';
    // nguonChi: NguonChi.Record;
    khoanChiId: string;
    khoanChi: KhoanChi.Record; // {};
    kichHoat: boolean; // true;
    loc: {
      [EMaDoiTuongApDung | EMaDoiTuongApDungCanBo]: any;
    };
    metadata: any; // {};
  }
}
