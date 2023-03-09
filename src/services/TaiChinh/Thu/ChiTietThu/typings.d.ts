import type { EDinhKy, EMaDoiTuongApDung } from '../../constant';
import { type KhoanThu } from '../KhoanThu/typings';
import { type MucThu } from '../MucThu/typings';

declare module ChiTietThu {
  export interface Record {
    _id: string;
    hoVaTen?: string;
    chiTietKhoanThu: IChiTietKhoanThu[];
    moTa?: string;
  }

  export interface IChiTietKhoanThu {
    khoanThu: KhoanThu.Record;
    mucThu?: MucThu.Record;
    soTienPhaiThu: number;
  }
}
