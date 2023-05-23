import type { EDinhKy, EMaDoiTuongApDung, EMaTrangThaiThanhToan } from '../../constant';
import { type DotThu } from '../DotThu/typings';
import { type KhoanThu } from '../KhoanThu/typings';
import { type MucThu } from '../MucThu/typings';

declare module ChiTietThu {
  export interface Record {
    _id: string;
    ma: string;
    danhSachSanPham: IThongTinSanPham[];
    khachHang: IThongTinKhachHang;
    moTa: string; // 'string';
    trangThai: EMaTrangThaiThanhToan; // 'open';
    danhSachGiaoDich: IThongTinGiaoDich[];
    soTienPhaiTra: number; // 0;
    soTienDaTra: number; // 0;
    soTienConLai: number; // 0;
    soTienHoanTra: number; // 0;
    dotThu?: DotThu.Record;
    khoanThu?: KhoanThu.Record;
    metadata?: any;
  }

  export interface IThongTinKhachHang {
    maDinhDanh: string; // 'string';
    hoTen: string; // 'string';
    email: string; //'string';
    diaChi: string; // 'string';
    soDienThoai?: string; // 'string';
    ngaySinh?: string; // '2000-12-31';
  }

  export interface IThongTinSanPham {
    stt?: number;
    nguonThu: NguonThu.Record; // 'string';
    khoanThu: KhoanThu.Record; // 'string';
    mucThu?: MucThu.Record; // 'string';
    soLuong: number; // 0;
    giaTien: number; // 0;
    layTuMucThu: boolean; // true;
  }

  export interface IThongTinGiaoDich {
    ma: string; // 'string';
    loai: 'editPaid' | 'pay' | 'refund'; // 'editPaid';
    loaiThanhToan?: 'bank' | 'manual'; // 'bank';
    soTien: number; //0;
    soTienDaTra: number;
    tacNhanXuLy: {
      ma: string; // 'string';
      ten: string; // 'string';
      thongTin?: any; // {};
    };
    thoiGianThucHien: string; // '2023-03-09T04:23:27.168Z';
  }

  export interface IDataImport {
    danhSachChiTietThu: Record[];
    danhSachLoi: {
      dong: number;
      loi: string[];
    }[];
    success: boolean;
  }
}
