
declare module PhuCapTangThem {
  export interface IRecord {
    ten: string;
    maDonVi: string;
    _id: string;
    soLuongNhanSu: number;
    trangThai: string;
    ghiChu: string;
    thang: number;
    nam: number;
    [k: string]: any;
  }
}
