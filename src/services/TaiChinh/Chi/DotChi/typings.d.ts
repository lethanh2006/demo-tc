import type { KhoanChi } from '../KhoanChi/typings';
import type { MucChi } from '../MucChi/typings';

declare module DotChi {
  export interface Record {
    _id: string;
    tenDot: string; // 'string';
    thoiGianBatDau: string; // '2023-03-02T08:12:50.994Z';
    thoiGianKetThuc: string; //'2023-03-02T08:12:50.994Z';
    khoanChiId: string;
    khoanChi: KhoanChi.Record; // {};
    danhSachMucChi: MucChi.Record[]; // [{}];
    kichHoat: boolean; // true;
  }
}
