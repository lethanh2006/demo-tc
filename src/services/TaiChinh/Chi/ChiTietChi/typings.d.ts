import type { EMaTrangThaiThanhToan } from '../../constant';
import { type ChiTietThu } from '../../Thu/ChiTietThu/typings';
import { type KhoanChi } from '../KhoanChi/typings';
import { type MucChi } from '../MucChi/typings';

declare module ChiTietChi {
  export interface Record {
    _id: string;
    ma: string;
    nguonChiId: string;
    nguonChi: NguonChi.Record;
    khoanChiId: string;
    khoanChi: KhoanChi.Record; // 'string';
    danhSachSanPham: IThongTinSanPham[];
    khachhangId: string;
    khachHang: ChiTietThu.IThongTinKhachHang;
    moTa: string; // 'string';
    trangThai: EMaTrangThaiThanhToan; // 'open';
    danhSachGiaoDich: ChiTietThu.IThongTinGiaoDich[];
    soTienPhaiChi: number; // 0;
    soTienDaChi: number; // 0;
    soTienConLai: number; // 0;
    soTienHoanTra: number; // 0;
  }

  export interface IThongTinSanPham {
    stt?: number;
    nguonChiId: string;
    nguonChi: NguonChi.Record; // 'string';
    khoanChiId: string;
    khoanChi: KhoanChi.Record; // 'string';
    mucChi?: MucChi.Record; // 'string';
    soLuong: number; // 0;
    giaTien: number; // 0;
    layTuMucChi: boolean; // true;
  }
}
