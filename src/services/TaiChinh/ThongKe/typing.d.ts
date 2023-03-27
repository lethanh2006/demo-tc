import { type Moment } from 'moment';
import { type EKieuDichVuThongKe, type EKieuHienThi } from '../constant';

declare module ThongKeTaiChinh {
  export interface IRecord {
    tenTrucX: string; // 'string';
    tenTrucY: string; //'string';
    duLieu: {
      ten: string; // 'string';
      giaTri: number; //0;
    }[];
  }

  export type TFilterBaoCao = {
    nam?: number;
    nguon?: string;
    khoan?: string;
    dot?: string;
    thoiGian?: Moment[];
    thoiGianBatDau?: string;
    thoiGianKetThuc?: string;
    kieuHienThi: EKieuHienThi;
    dichVu?: EKieuDichVuThongKe;
  };
}
