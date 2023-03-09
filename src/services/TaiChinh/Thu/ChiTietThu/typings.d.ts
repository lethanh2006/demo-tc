import type { EDinhKy, EMaDoiTuongApDung } from '../../constant';
import { type KhoanThu } from '../KhoanThu/typings';
import { type MucThu } from '../MucThu/typings';

declare module ChiTietThu {
  export interface Record {
    _id: string;
    ma: string;
    thongTinSanPham: IThongTinSanPham[];
    khachHang: IThongTinKhachHang;
    moTa: string; // 'string';
    trangThai: string; // 'open';
    danhSachGiaoDich: IThongTinGiaoDich[];
    soTienPhaiTra: number; // 0;
    soTienDaTra: number; // 0;
    soTienConLai: number; // 0;
    soTienHoanTra: number; // 0;
  }

  export interface IThongTinKhachHang {
    maKhachHang: string; // 'string';
    hoTen: string; // 'string';
    cmtCccd: string; // 'string';
    soDienThoai: string; // 'string';
    ngaySinh: string; // '2000-12-31';
  }

  export interface IThongTinSanPham {
    nguonThu: NguonThu.Record; // 'string';
    khoanThu: KhoanThu.Record; // 'string';
    mucThu?: MucThu.Record; // 'string';
    soLuongSanPham: number; // 0;
    soTien: number; // 0;
    layTuMucThu: boolean; // true;
  }

  export interface IThongTinGiaoDich {
    ma: string; // 'string';
    loai: string; // 'editPaid';
    loaiThanhToan: string; // 'bank';
    soTienDaTra: number; //0;
    tacNhanXuLy: {
      ma: string; // 'string';
      ten: string; // 'string';
      thongTin: any; // {};
    };
    thoiGianThucHien: string; // '2023-03-09T04:23:27.168Z';
  }
}
