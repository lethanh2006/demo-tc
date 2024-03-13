import { type ChucVu } from '@/services/DanhMuc/ChucVu/typing';
import { type DonViViTri } from '@/services/DanhMuc/DonViViTri/typing';
import { type ETrangThaiChinhSua } from '../Core/constant';
import { type ELoaiCanBoKhac } from '../constant';
import { type EHangChucDanhNgheNghiep, type ELoaiCanBoGiangVien } from '@/services/DanhMuc/constant';
import { type ELoaiKhenThuong } from '@/services/KhenThuong/constants';
import { type DienBienLuong } from '../DienBienLuong/typing';
import { type DienBienPhuCap } from '../DienBienPhuCap/typing';
import { type QuaTrinhCongTac } from '../QuaTrinhCongTac/typing';
import { type KhenThuong } from '../KhenThuong/typing';
import { type QuaTrinhDaoTaoBoiDuong } from '../QuaTrinhDaoTaoBoiDuong/typing';
import { type DonViCanBoViTri } from '@/services/DanhMuc/DonViCanBoViTri/typing';
import {DienBienKhoan} from "@/services/HoSoNhanSu/DienBienKhoan/typing";

declare module ThongTinNhanSu {
  export interface IRecord {
    // Dùng để filters
    idDotCapNhat?: string;
    change?: boolean | Record<string, any> | null;
    _id: string;
    ssoId: string;
    maCanBo: string;
    hoDem: string;
    ten: string;
    tenGoiKhac: string;
    biDanh: string;
    email: string;
    nganh: string;
    trinhDoDaoTao: string|null;
    donViLamViec: string|null;
    viTriChucDanh: string|null;
    gioiTinh: string;
    emailCanBo: string;
    ngaySinh: string;
    maDonVi: string;

    noiOQuanMa: string; // '926';
    noiOQuanTen: string; // 'Huyện Phong Điền';
    noiOSoNha: string; // 'Số 9/C3, Tổ 9';
    noiOThanhPhoMa: string; // '92';
    noiOThanhPhoTen: string; // 'Thành phố Cần Thơ';
    noiOXaMa: string; // '31312';
    noiOXaTen: string; // 'Xã Mỹ Khánh';
    noiSinhQuanMa: string; // '925';
    noiSinhQuanTen: string; // 'Huyện Cờ Đỏ';
    noiSinhThanhPhoMa: string; // '92';
    noiSinhThanhPhoTen: string; // 'Thành phố Cần Thơ';
    noiSinhXaMa: string; // '31261';
    noiSinhXaTen: string; // 'Thị trấn Cờ Đỏ';

    queQuanSoNha: string;
    queQuanDuong: string;
    queQuanThanhPhoMa: string;
    queQuanQuanMa: string;
    queQuanXaMa: string;
    queQuanThanhPhoTen: string;
    queQuanQuanTen: string;
    queQuanXaTen: string;
    hoKhauSoNha: string;
    hoKhauDuong: string;
    hoKhauThanhPhoMa: string;
    hoKhauQuanMa: string;
    hoKhauXaMa: string;
    hoKhauSoNha: string;
    hoKhauDuong: string;
    hoKhauThanhPhoMa: string;
    hoKhauQuanMa: string;
    hoKhauXaMa: string;
    hoKhauThanhPhoTen: string;
    hoKhauQuanTen: string;
    hoKhauXaTen: string;

    sdtCaNhan: string;
    sdtNhaRieng: string;
    sdtCoQuan: string;
    quocTichId: string | null;
    maQuocTich: string | null;
    tenQuocTich: string | null;
    maQuoctich: string | null;
    danTocId: string | null;
    tenDanToc: string | null;
    maDanToc: string | null;
    tonGiaoId: string | null;
    tenTonGiao: string | null;
    maTonGiao: string | null;
    cccdCMND: string;
    ngayCap: string;
    noiCap: string;
    tinhTrangHonNhan: any;
    tenNganHang: string;
    chiNhanh: string;
    soTaiKhoan: string;
    soSoBHXH: string;
    noiCapBHXH: string;
    ngayCapBHXH: string;
    ngayThamGiaBHXH: string;
    ghiChuBHXH: string;
    maSoThue: string;
    ngayCapMaSoThue: string;
    donViQuanLyId?: string;
    donViQuanLy?: DonVi.IRecord;
    chieuCao: number;
    canNang: number;
    nhomMau: string;

    laDangVien: boolean;
    ngayVaoDangDuBi: string;
    ngayChinhThuc: string;
    ngayKetNap: string;
    ngayNhapNgu: string;

    laDoanVien: boolean;
    thamGiaQuanDoi: boolean;
    tinhTrangSucKhoe: string;
    laGiangVienCoHuu: boolean;
    laChuyenVien: boolean;
    laGiangVienThinhGiang: boolean;
    trinhDoGiaoDucPhoThongId: string;

    trinhDoLyLuanChinhTriId: string;
    trinhDoLyLuanChinhTri?: Partial<TrinhDoLyLuanChinhTri.IRecord>;
    trinhDoQuanLyHanhChinhId: string;
    trinhDoQuanLyHanhChinh?: Partial<TrinhDoQuanLyHanhChinh.IRecord>;
    trinhDoQuanLyNhaNuocId: string;
    trinhDoQuanLyNhaNuoc?: Partial<TrinhDoQuanLyNhaNuoc.IRecord>;

    trinhDoTinHocId: string;
    trinhDoTinHoc?: TrinhDoTinHoc.IRecord;
    danhHieuPhongTangId: string;
    kienThucANQP: string;
    thuongTat: boolean;
    phanTramThuongTat: string;
    soTruongCongTac: string;
    ngoaiNguId?: NgoaiNguCuaNhanSu.IRecord['_id'];
    ngoaiNgu?: NgoaiNguCuaNhanSu.IRecord;
    khungNangLucNgoaiNguId: string;
    donViId: string;
    trangThaiChinhSua: ETrangThaiChinhSua;
    donVi?: Partial<DonVi.IRecord>;
    chucVuChinh?: Partial<ChucVu.IRecord>;
    laGiangVienNuocNgoai: boolean;
    loaiHoSo: string;
    loaiHoSoKhac: ELoaiCanBoKhac;
    lichSuBanThanKhaiRo: string;
    lichSuBanThanThamGia: string;
    lichSuBanThanCoThanNhan: string;

    chucVuChinhId: string|null; // '64803914c0fb5270804566ac';
    maChucVuChinh: string; // '63';
    chucVuChinh?: Partial<ChucVu.IRecord>;
    donViChinhId?: string | null;
    donViChinh?: Partial<DonVi.IRecord>;
    donViViTri?: DonViViTri.IRecord;

    createdAt: string;
    updatedAt: string;

    loaiCanBoGiangVien: ELoaiCanBoGiangVien;
    yeuCauChinhSua: string;

    chucDanhNgheNghiep: string;
    chucDanhGiangVienId: string;
    chucDanhGiangVien?: Partial<ChucDanh.IRecord>;

    listFileUrl: string[];
    urlAnhDaiDien: string;
    trangThai: string;

    ngayTuyenDung: string;
    donViTuyenDung?: Partial<DonVi.IRecord>;
    tenDonViTuyenDung: string;
    dotTuyenDung?: DotTuyenDung.IRecordDotTuyenDung;
    hinhThucTuyenDung: any;

    hocHam: string;
    hocVi: string;

    trangThaiKhoa: string;
    yeuCauChinhSua: string;

    // Form hồ sơ
    donViId: string;
    stt: number;
    email365: string;
    ngachLuongId: string;
    ngachLuong?: NgachLuong.IRecordHemis;
    maNgachLuong: string;
    hang: EHangChucDanhNgheNghiep;
    bacLuongId: string | null;
    heSo: number;
    ngayHuong: string;
    trinhDoGiaoDucPhoThongId: string;
    trinhDoDaoTaoId: string;
    maNganh: string|null;
    trinhDoLyLuanChinhTriId: string;
    trinhDoQuanLyNhaNuocId: string;
    danhHieu: string;
    namDuocPhong: number;
    soTruongCongTac: string;
    donViViTriId: string;

    dsKhenThuong?: KhenThuong.IRecord[];
    danhSachKhenThuong?: KhenThuong.IRecord[];

    dsSangKien?: SangKien.IRecord[];
    danhSachSangKien?: SangKien.IRecord[];

    dsDoiTuongChinhSach?: DoituongChinhSach.IRecord[];
    danhSachDoiTuongChinhSach?: DoituongChinhSach.IRecord[];

    dsKyLuat?: KyLuat.IRecord[];
    danhSachKyLuat?: KyLuat.IRecord[];

    dsQuaTrinhDaoTaoBoiDuong?: QuaTrinhDaoTaoBoiDuong.IRecord[];
    danhSachQuaTrinhDaoTaoBoiDuong?: QuaTrinhDaoTaoBoiDuong.IRecord[];

    dsQuaTrinhCongTac?: QuaTrinhCongTac.IRecord[];
    danhSachQuaTrinhCongTac?: QuaTrinhCongTac.IRecord[];

    dsQuanHeGiaDinhVeBanThan?: QuanHeGiaDinhVeBanThan.IRecord[];
    danhSachQuanHeGiaDinhVeBanThan?: QuanHeGiaDinhVeBanThan.IRecord[];

    dsQuanHeGiaDinhVeBenVoChong?: QuanHeGiaDinhVeBenVoChong.IRecord[];
    danhSachQuanHeGiaDinhVeBenVoChong?: QuanHeGiaDinhVeBenVoChong.IRecord[];

    danhSachDonViCanBoViTri?: DonViCanBoViTri.IRecord[];
    dsDonViCanBoViTri?: DonViCanBoViTri.IRecord[];

    danhSachDienBienLuong?: DienBienLuong.IRecord[];
    dsDienBienLuong?: DienBienLuong.IRecord[];

    danhSachDienBienPhuCap?: DienBienPhuCap.IRecord[];
    danhSachDienBienKhoan?: DienBienKhoan.IRecord[];
    dsDienBienPhuCap?: DienBienPhuCap.IRecord[];
    dsDienBienKhoan?: DienBienKhoan.IRecord[];

    danhSachThongTinTrinhDoDaoTao?: ThongTinTrinhDoDaoTao.IRecord[];
    dsThongTinTrinhDoDaoTao?: ThongTinTrinhDoDaoTao.IRecord[];

    danhSachHocHam?: HocHam.IRecord[];
    dsHocHam?: HocHam.IRecord[];

    danhSachThongTinTinHoc?: TinHocCuaNhanSu.IRecord[];
    dsThongTinTinHoc?: TinHocCuaNhanSu.IRecord[];

    danhSachThongTinNgoaiNgu?: NgoaiNguCuaNhanSu.IRecord[];
    dsThongTinNgoaiNgu?: NgoaiNguCuaNhanSu.IRecord[];

    danhSachThongTinTrinhDoLyLuanChinhTri?: TrinhDoLyLuanChinhTriCuaNhanSu.IRecord[];
    dsThongTinTrinhDoLyLuanChinhTri?: TrinhDoLyLuanChinhTriCuaNhanSu.IRecord[];

    danhSachThongTinTrinhDoQuanLyHanhChinh?: TrinhDoQuanLyHanhChinhCuaNhanSu.IRecord[];
    dsThongTinTrinhDoQuanLyHanhChinh?: TrinhDoQuanLyHanhChinhCuaNhanSu.IRecord[];

    danhSachThongTinTrinhDoQuanLyNhaNuoc?: TrinhDoQuanLyNhaNuocCuaNhanSu.IRecord[];
    dsThongTinTrinhDoQuanLyNhaNuoc?: TrinhDoQuanLyNhaNuocCuaNhanSu.IRecord[];

    danhSachBoiDuongQuocPhongAnNinh?: BoiDuongQPANCuaNhanSu.IRecord[];
    dsBoiDuongQuocPhongAnNinh?: BoiDuongQPANCuaNhanSu.IRecord[];

    tenDonViQuanLy?: string;
    tenDonViChinh?: string;
    hoTen?: string;
    donViDangCongTac?: string;

    ngayBatDauLamViecTaiTruong?: string;
    donViTuyenDungId?: string | null;
    donViTuyenDung?: DonVi.IRecord;
    donViViTriTuyenDungId?: string | null;
    donViViTriTuyenDung?: DonViViTri.IRecord;
    tenDonViViTriTuyenDung?: string;
    ngayTuyenDung?: string;
    hinhThucTuyenDungId?: string;
    hinhThucTuyenDung?: HinhThucTuyenDung.IRecord;
    dotTuyenDungId?: string;
    dotTuyenDung?: DotTuyenDung.IRecordDotTuyenDung;
    soBaoDanh?: string;
    ngayVaoNganh?: string;
    viTriChucDanh?: DonViCanBoViTri.IRecord;

    thoiGianGuiDuyet?: string;
  }
}
