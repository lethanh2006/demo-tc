import type {
  EDinhKy,
  EMaDoiTuongApDung,
  EMaDoiTuongApDungCanBo,
  EPhamViKhoanChi,
} from '../../constant';

declare module KhoanChi {
  export interface Record {
    _id: string;
    ma: string;
    ten: string;
    dinhKy?: EDinhKy;
    chiTheoDot: boolean;
    nguonChiId: string;
    nguonChi: NguonThu.Record;
    phamVi?: EPhamViKhoanChi;
    thuocTinhLoc: (EMaDoiTuongApDung | EMaDoiTuongApDungCanBo)[];
  }
}
