declare module DotDangKyEd {
  export interface Record {
    active: boolean;
    _id: string;
    tenDot: string;
    hinhThucDaoTaoId: number;
    ngayBatDau: string;
    ngayKetThuc: string;
    moTa: string;
    ngayKichHoat: string;
    createdAt: string;
    updatedAt: string;
  }
}

declare module DangKySachEd {
  export interface Record {
    nam: string;
    _id: string;
    hinhThucDaoTaoId: string;
    dotDangKy: string;
    hoTen: string;
    maSv: string;
    maLopHanhChinh: string;
    loaiTaiKhoanEd: string;
    email: string;
    ngaySinh: string;
    hocPhanDangKy: [
      {
        tenHocPhan: string;
        nhomHocPhan: string;
        tenGiangVien: string;
        maGiangVien: string;
      },
    ];
    trangThaiThanhToan: string;
    identityCode: string;
    idHoaDon: string;
    createdAt: string;
    updatedAt: string;
  }
  export interface PriceRecord {
    currency: string;
    active: boolean;
    _id: string;
    name: string;
    product: string;
    unitAmount: number;
    createdAt: string;
    updatedAt: string;
  }
  export interface PostRecord {
    nam: number;
    dotDangKy: {};
    hoTen: string;
    maSv: string;
    maLopHanhChinh: string;
    hinhThucDaoTaoId: string;
    email: string;
    ngaySinh: string;
    idHoaDon: string;
    loaiTaiKhoanEd: string;
    hocPhanDangKy: [
      {
        tenHocPhan: string;
        nhomHocPhan: string;
        tenGiangVien: string;
        maGiangVien: string;
      },
    ];
  }
  export interface PutRecord {
    hoTen: string;
    email: string;
    ngaySinh: string;
    hocPhanDangKy: [
      {
        tenHocPhan: string;
        nhomHocPhan: string;
        tenGiangVien: string;
        maGiangVien: string;
      },
    ];
    loaiTaiKhoanEd: string;
  }
}

declare module TaiKhoanEd {
  export interface Record {
    _id: string;
    maSinhVien: string;
    username: string;
    hoDem: string;
    hoTen: string;
    loaiTaiKhoan: string;
    ngayHetHan: string;
    ngayXuat: string;
    ten: string;
    trangThai: string;
    hinhThucDaoTaoId: number;
  }
}
