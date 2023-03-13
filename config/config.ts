// https://umijs.org/config/
import { defineConfig } from 'umi';
import defaultSettings from './defaultSettings';
import proxy from './proxy';
const { REACT_APP_ENV } = process.env;
export default defineConfig({
  hash: true,
  antd: {},
  dva: {
    hmr: true,
  },
  layout: {
    // https://umijs.org/zh-CN/plugins/plugin-layout
    locale: true,
    siderWidth: 200,
    ...defaultSettings,
  },
  // https://umijs.org/zh-CN/plugins/plugin-locale
  locale: {
    // enable: true,
    default: 'vi-VN',
    antd: true,
    // default true, when it is true, will use `navigator.language` overwrite default
    baseNavigator: false,
    // baseSeparator: '_',
  },
  dynamicImport: {
    loading: '@ant-design/pro-layout/es/PageLoading',
  },
  targets: {
    ie: 11,
  },
  routes: [
    {
      path: '/user',
      layout: false,
      routes: [
        {
          path: '/user/login',
          layout: false,
          name: 'login',
          component: './user/Login',
        },
        {
          path: '/user',
          redirect: '/user/login',
        },
        {
          component: '404',
        },
      ],
    },
    {
      hideInMenu: true,
      name: 'account',
      icon: 'user',
      path: '/account',
      routes: [
        {
          name: 'center',
          icon: 'smile',
          path: '/account/center',
          component: './account/center',
        },
        // {
        //   name: 'settings',
        //   icon: 'smile',
        //   path: '/account/settings',
        //   component: './account/settings',
        // },
      ],
    },

    ///////////////////////////////////
    // DEFAULT MENU
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: './TrangChu',
      icon: 'HomeOutlined',
    },
    {
      name: 'News',
      icon: 'NotificationOutlined',
      path: '/tintuc',
      access: 'sinhVienVaNhanVien',
      routes: [
        {
          path: './',
          component: './TinTuc',
          hideInMenu: true,
        },
        {
          path: './chitiet',
          hideInMenu: true,
          component: './TinTuc/ChiTietTinTuc.tsx',
        },
      ],
    },
    {
      name: 'Lich',
      icon: 'CalendarOutlined',
      path: '/calendar',
      component: './Calendar',
      access: 'sinhVienVaNhanVien',
    },

    ////////////////////////////////////////
    // MENU SINH VIEN
    {
      name: 'HocTap',
      icon: 'EditOutlined',
      path: '/hoctap',
      access: 'sinhVien',
      routes: [
        {
          name: 'TienTrinhHocTap',
          path: './tientrinh',
          component: './TienTrinhHocTap',
          access: 'sinhVien',
        },
        // {
        //   name: 'DangKyNhuCau',
        //   path: './nhucau',
        //   component: './DangKyTinChi/DangKyNhuCau',
        //   access: 'sinhVien',
        // },
        // {
        //   name: 'DangKyTinChi',
        //   path: './tinchi',
        //   component: './DangKyTinChi',
        //   access: 'sinhVien',
        // },
        {
          name: 'LopTinChi',
          path: 'loptinchi',
          access: 'sinhVien',
          routes: [
            {
              path: './',
              component: './LopTinChi',
              hideInMenu: true,
              exact: true,
            },
            {
              path: './:id',
              component: './LopTinChi/$id',
              hideInMenu: true,
              exact: true,
            },
          ],
        },
        {
          name: 'LopHanhChinh',
          path: './lophanhchinh',
          component: './LopHanhChinh/SinhVien',
          access: 'sinhVien',
        },
        {
          name: 'KetQuaHocTap',
          path: './gochoctap',
          access: 'sinhVien',
          component: './LopTinChi/GocHocTap',
        },
      ],
    },
    {
      name: 'DichVuMotCuaSinhVien',
      icon: 'AuditOutlined',
      path: '/dichvumotcuasv',
      access: 'sinhVien',
      routes: [
        {
          path: './',
          component: './DichVuMotCuaV2/SinhVien/LichSu',
          hideInMenu: true,
        },
        {
          name: 'TaoDon',
          path: './taodon',
          access: 'sinhVien',
          hideInMenu: true,
          routes: [
            {
              path: './',
              component: './DichVuMotCuaV2/SinhVien/GuiDon',
              extract: true,
            },
            {
              path: './:id',
              component: './DichVuMotCuaV2/SinhVien/GuiDon/$id',
              extract: true,
            },
          ],
        },
      ],
    },
    {
      name: 'CongNoSinhVien',
      icon: 'TransactionOutlined',
      path: '/congnosinhvien',
      component: './CongNo/CongNoSinhVien',
      access: 'sinhVien',
    },

    /////////////////////////////////////////
    // MENU GIANG VIEN - CAN BO
    // {
    //   name: 'LopTinChi',
    //   icon: 'SolutionOutlined',
    //   path: '/loptinchi',
    //   access: 'accessFilter',
    //   maChucNang: 'LOP_TIN_CHI',
    //   routes: [
    //     {
    //       name: 'DanhSachLop',
    //       path: 'danhsachlop',
    //       routes: [
    //         {
    //           path: './',
    //           component: './LopTinChi',
    //           hideInMenu: true,
    //           exact: true,
    //         },
    //         {
    //           path: './:id',
    //           component: './LopTinChi/$id',
    //           hideInMenu: true,
    //           exact: true,
    //         },
    //       ],
    //     },
    //     {
    //       name: 'ThongKeGioGiang',
    //       path: 'thongkegiogiang',
    //       component: './ThongKeGioGiang',
    //     },
    //   ],
    // },
    // {
    //   name: 'LopHanhChinh',
    //   icon: 'TeamOutlined',
    //   path: '/lophanhchinh',
    //   access: 'accessFilter',
    //   maChucNang: 'LOP_HANH_CHINH',
    //   routes: [
    //     {
    //       path: './',
    //       component: './LopHanhChinh/GiangVien',
    //       hideInMenu: true,
    //       exact: true,
    //     },
    //     {
    //       path: './:id',
    //       component: './LopHanhChinh/GiangVien/$id',
    //       hideInMenu: true,
    //       exact: true,
    //     },
    //   ],
    // },

    // TUONG TAC
    // {
    //   name: 'TuongTac',
    //   icon: 'bell',
    //   path: './tuongtac',
    //   // access: 'adminVaQuanTri',
    //   routes: [
    //     {
    //       name: 'ThongBao',
    //       path: 'thongbao',
    //       component: './ThongBao/index.tsx',
    //       access: 'routeFilter',
    //       maChucNang: 'thong-bao:read',
    //     },
    //     // {
    //     //   name: 'Zalo',
    //     //   path: 'zalo',
    //     //   // component: './ThongBao/index.tsx',
    //     //   access: 'adminAccessFilter',
    //     //   maChucNang: 'zalo:send',
    //     // },
    //     // {
    //     //   name: 'Email',
    //     //   path: 'email',
    //     //   // component: './ThongBao/index.tsx',
    //     //   access: 'adminAccessFilter',
    //     //   maChucNang: 'email:send',
    //     // },
    //     // {
    //     //   name: 'OneSignal',
    //     //   path: 'onesignal',
    //     //   // component: './ThongBao/index.tsx',
    //     //   access: 'adminAccessFilter',
    //     //   maChucNang: 'onesignal:send',
    //     // },
    //   ],
    // },

    // VAN PHONG SO
    // {
    //   name: 'VanPhongSoNhanVien',
    //   icon: 'PaperClipOutlined',
    //   path: '/vanphongsonhanvien',
    //   access: 'nhanVien',
    //   routes: [
    //     {
    //       name: 'QuanLyLichTuan',
    //       path: './lichtuan',
    //       access: 'accessFilter',
    //       maChucNang: 'lich-tuan:read',
    //       component: './VanPhongSo/QuanLyLichTuan',
    //     },
    //     {
    //       name: 'LichSinhNhat',
    //       path: 'lichsinhnhat',
    //       access: 'accessFilter',
    //       maChucNang: 'get-wall-general-event:read',
    //       component: './VanPhongSo/LichSinhNhat',
    //     },
    //     // {
    //     //   name: 'TaoDon',
    //     //   path: 'taodon',
    //     //   access: 'accessFilter',
    //     //   maChucNang: 'don-dvmc-thao-tac:create',
    //     //   routes: [
    //     //     {
    //     //       path: './',
    //     //       component: './DichVuMotCuaV2/SinhVien/GuiDon',
    //     //       hideInMenu: true,
    //     //       extract: true,
    //     //     },
    //     //     {
    //     //       path: './:id',
    //     //       component: './DichVuMotCuaV2/SinhVien/GuiDon/$id',
    //     //       hideInMenu: true,
    //     //       extract: true,
    //     //     },
    //     //   ],
    //     // },
    //     // {
    //     //   name: 'DonDaGui',
    //     //   path: 'lichsu',
    //     //   component: './DichVuMotCuaV2/NhanVien/LichSu',
    //     //   access: 'accessFilter',
    //     //   maChucNang: 'don-dvmc-thao-tac:read-my',
    //     // },
    //     {
    //       name: 'DonMuonXe',
    //       path: './donmuonxe',
    //       component: './VanPhongSo/DonMuonXe/index.tsx',
    //     },
    //     {
    //       name: 'ThongTinMuonXe',
    //       path: './thongtinmuonxe',
    //       component: './VanPhongSo/ThongTinMuonXe/index.tsx',
    //     },
    //     {
    //       name: 'DonMuonPhongHop',
    //       path: './donmuonphonghop',
    //       component: './VanPhongSo/DonMuonPhongHop/index.tsx',
    //     },
    //     {
    //       name: 'DonBaoCaoSuCo',
    //       path: './donbaocaosuco',
    //       component: './VanPhongSo/DonBaoCaoSuCo/index.tsx',
    //     },
    //     {
    //       name: 'ChuyenVienDieuPhoiQuanLyDon',
    //       path: './quanlydondieuphoi',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //       access: 'accessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //     },
    //     {
    //       name: 'ChuyenVienTiepNhanQuanLyDon',
    //       path: './quanlydonchuyenvien',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //       access: 'accessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-my',
    //     },
    //   ],
    // },
    // QUAN LY KHOA HOC
    // {
    //   name: 'QuanLyKhoaHoc',
    //   icon: 'AuditOutlined',
    //   path: '/quanlykhoahoc',
    //   routes: [
    //     {
    //       name: 'KetQuaNCKH',
    //       path: './canhankekhai',
    //       routes: [
    //         {
    //           name: 'HuongDanNghienCuuSinh',
    //           path: './huongdanncs',
    //           component: './QuanLyKhoaHoc/HuongDanNCS',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'NhiemVuKHCN',
    //           path: './nhiemvukhcn',
    //           component: './QuanLyKhoaHoc/NhiemVuKHCN',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'BienSoanSach',
    //           path: './biensoansach',
    //           component: './QuanLyKhoaHoc/BienSoanSach',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'BaiBaoKhoaHoc',
    //           path: './baibaokhoahoc',
    //           component: './QuanLyKhoaHoc/BaiBaoKhoaHoc',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'BaiVietHoiThaoKH',
    //           path: './baiviethoithaoKHtoadamKH',
    //           component: './QuanLyKhoaHoc/BaiVietHoiThaoKhoaHoc',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'BangSangChe',
    //           path: './bangsangche',
    //           component: './QuanLyKhoaHoc/BangSangChe',
    //           access: 'nhanVien',
    //         },
    //         {
    //           name: 'TacPhamThanhTich',
    //           path: './tacphamthanhtich',
    //           component: './QuanLyKhoaHoc/TacPhamThanhTich',
    //           access: 'nhanVien',
    //         },
    //         // {
    //         //   name: 'TongKet',
    //         //   path: './tongket',
    //         //   component: './QuanLyKhoaHoc/TongKet/CongTrinhNCKH',
    //         //   access: 'nhanVien',
    //         // },
    //         {
    //           name: 'DeTaiCapCoSo',
    //           path: './detaicapcoso',
    //           routes: [
    //             {
    //               name: 'DanhSachDeTai',
    //               path: './danhsachdetai',
    //               access: 'nhanVien',
    //               component: './QuanLyKhoaHocV2/DangKyDeTai',
    //             },
    //             {
    //               name: 'HoiDongThamGia',
    //               path: './myhoidong',
    //               access: 'nhanVien',
    //               component: './QuanLyKhoaHocV2/HoiDongKHCN/MyHoiDong',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'ThongKe',
    //           icon: 'PieChartOutlined',
    //           path: './thongke',
    //           access: 'nhanVien',
    //           routes: [
    //             {
    //               name: 'CongTrinhNCKH',
    //               path: './congtrinhnckh',
    //               access: 'nhanVien',
    //               component: './QuanLyKhoaHoc/TongKet/GioNCKH',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'YeuCauThanhVien',
    //           icon: 'ExclamationCircleOutlined',
    //           path: './yeucauthanhvien',
    //           routes: [
    //             {
    //               name: 'YeuCauGuiDen',
    //               component: './QuanLyKhoaHoc/YeuCauThanhVien/GuiDen',
    //               path: './guiden',
    //               access: 'nhanVien',
    //             },
    //             {
    //               name: 'YeuCauGuiDi',
    //               component: './QuanLyKhoaHoc/YeuCauThanhVien/GuiDi',
    //               path: './guidi',
    //               access: 'nhanVien',
    //             },
    //           ],
    //         },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   name: 'QuanLyNCKH',
    //   path: './quanly',
    //   icon: 'AppstoreOutlined',
    //   routes: [
    //     {
    //       name: 'DeTaiCapCoSo',
    //       path: './detaicapcoso',
    //       routes: [
    //         {
    //           name: 'DangKy',
    //           path: './tochucdangky',
    //           routes: [
    //             {
    //               name: 'DotDangKy',
    //               path: './dotdangky',
    //               access: 'routeFilterCanBoPhongQLKH',
    //               maChucNang: 'ke-hoach-de-tai:read',
    //               component: './QuanLyKhoaHocV2/DotDangKy',
    //             },
    //             {
    //               name: 'TiepNhanDangKy',
    //               path: './tiepnhandangky',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/TiepNhanDangKy',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'XetDuyet',
    //           path: './xetduyetdetai',
    //           routes: [
    //             {
    //               name: 'XetDuyetSauHoiDong',
    //               path: './xetduyetsauhoidong',
    //               access: 'routeFilterCanBoPhongQLKH',
    //               maChucNang: 'de-tai-khcn:update',
    //               component: './QuanLyKhoaHocV2/XetDuyetSauHoiDong',
    //             },
    //             {
    //               name: 'HoiDong',
    //               path: './hoidong',
    //               access: 'routeFilterCanBoPhongQLKH',
    //               maChucNang: 'hoi-dong-khcn:read',
    //               component: './QuanLyKhoaHocV2/HoiDongKHCN/HoiDongXetDuyet',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'QuyetDinhGiao',
    //           path: './quyetdinhgiao',
    //           component: './QuanLyKhoaHocV2/QuyetDinhGiao',
    //           access: 'routeFilterCanBoPhongQLKH',
    //           maChucNang: 'ke-hoach-de-tai:read',
    //         },
    //         {
    //           name: 'DeCuong',
    //           path: './xetduyetdecuong',
    //           routes: [
    //             {
    //               name: 'TiepNhanDeCuong',
    //               path: './tiepnhandecuong',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/XetDuyetDeCuong/TiepNhanDeCuong',
    //             },
    //             {
    //               name: 'XetDuyetSauHoiDong',
    //               path: './xetduyetsauhoidong',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/XetDuyetDeCuong',
    //             },
    //             {
    //               name: 'HoiDong',
    //               path: './hoidong',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/HoiDongKHCN/HoiDongDeCuong',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'ThucHien',
    //           path: './thuchiendetai',
    //           access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //           component: './QuanLyKhoaHocV2/ThucHienDeTai',
    //         },

    //         {
    //           name: 'NghiemThu',
    //           path: './nghiemthudetai',
    //           routes: [
    //             {
    //               name: 'XetDuyetSauHoiDong',
    //               path: './xetduyetsauhoidong',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/NghiemThuDeTai',
    //             },
    //             {
    //               name: 'HoiDong',
    //               path: './hoidong',
    //               access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //               component: './QuanLyKhoaHocV2/HoiDongKHCN/HoiDongNghiemThuDeTai',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'SauNghiemThu',
    //           path: './saunghiemthu',
    //           access: 'canBoQLKHPhongVaCanBoQLKHDonVi',
    //           component: './QuanLyKhoaHocV2/SauNghiemThu',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'KetQuaNCKH',
    //       path: './ketquannckh',
    //       routes: [
    //         {
    //           name: 'ThongTinTongHop',
    //           icon: 'PieChartOutlined',
    //           path: './thongtintonghop',
    //           access: 'routeFilterCanBoPhongQLKH',
    //           maChucNang: 'qlkh:read',
    //           component: './QuanLyKhoaHoc/Admin/ThongTinTongHop',
    //         },
    //         // {
    //         //   name: 'DotKhaiBaoKHCN',
    //         //   path: './dotkhaibaokhcn',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         //   component: './DotKhaiBaoKHCN',
    //         // },
    //         // {
    //         //   name: 'HuongDanNghienCuuSinh',
    //         //   path: './huongdanncs',
    //         //   component: './QuanLyKhoaHoc/HuongDanNCS',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'NhiemVuKHCN',
    //         //   path: './nhiemvukhcn',
    //         //   component: './QuanLyKhoaHoc/NhiemVuKHCN',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'BienSoanSach',
    //         //   path: './biensoansach',
    //         //   component: './QuanLyKhoaHoc/BienSoanSach',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'BaiBaoKhoaHoc',
    //         //   path: './baibaokhoahoc',
    //         //   component: './QuanLyKhoaHoc/BaiBaoKhoaHoc',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'BaiVietHoiThaoKH',
    //         //   path: './baiviethoithaoKHtoadamKH',
    //         //   component: './QuanLyKhoaHoc/BaiVietHoiThaoKhoaHoc',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'BangSangChe',
    //         //   path: './bangsangche',
    //         //   component: './QuanLyKhoaHoc/BangSangChe',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         // {
    //         //   name: 'TacPhamThanhTich',
    //         //   path: './tacphamthanhtich',
    //         //   component: './QuanLyKhoaHoc/TacPhamThanhTich',
    //         //   access: 'routeFilterCanBoPhongQLKH',
    //         //   maChucNang: 'qlkh:read',
    //         // },
    //         {
    //           name: 'DanhSachGiangVien',
    //           icon: 'ContainerOutlined',
    //           path: './qlkhadmin',
    //           access: 'routeFilterCanBoPhongQLKH',
    //           maChucNang: 'qlkh:read',
    //           component: './QuanLyKhoaHoc/Admin',
    //         },
    //         {
    //           name: 'YeuCauThanhVien',
    //           component: './QuanLyKhoaHoc/YeuCauThanhVien/PhongQLKH',
    //           access: 'routeFilterCanBoPhongQLKH',
    //           maChucNang: 'qlkh:read',
    //           path: './tonghopyeucau',
    //           icon: 'ExclamationCircleOutlined',
    //         },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   name: 'QuanLyThuVien',
    //   icon: 'container',
    //   path: './quanlythuvien',
    //   access: 'adminAccessFilter',
    //   maChucNang: 'thu-vien:dashboard',
    //   routes: [
    //     {
    //       name: 'DashBoard',
    //       icon: 'smile',
    //       path: './dashboard',
    //       component: './QuanLyThuVien/Dashboard',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'thu-vien:dashboard',
    //     },
    //     {
    //       name: 'QuanLyThuVien',
    //       icon: 'smile',
    //       path: './quanly',
    //       component: './QuanLyThuVien',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'thu-vien:read',
    //     },
    //     {
    //       name: 'QuanLyDot',
    //       icon: 'smile',
    //       path: './quanlydot',
    //       component: './QuanLyThuVien/QuanLyDot',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'dot-nop-tai-lieu:read',
    //     },
    //     {
    //       name: 'QuanLyLuanAn',
    //       icon: 'smile',
    //       path: './quanlyluanan',
    //       component: './QuanLyThuVien/QuanLyLuanAn',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'QuanLyLuanVan',
    //       icon: 'smile',
    //       path: './quanlyluanvan',
    //       component: './QuanLyThuVien/QuanLyLuanVan',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'QuanLyKhoaLuan',
    //       icon: 'smile',
    //       path: './quanlykhoaluan',
    //       component: './QuanLyThuVien/QuanLyKhoaLuan',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'luan-an:read',
    //     },
    //   ],
    // },
    // {
    //   name: 'ThuVien',
    //   icon: 'container',
    //   path: './quanlythuviensinhvien',
    //   access: 'sinhVien',
    //   routes: [
    //     {
    //       name: 'LuanAn',
    //       icon: 'smile',
    //       path: './quanlyluanansinhvien',
    //       component: './QuanLyThuVien/QuanLyLuanAn',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'LuanVan',
    //       icon: 'smile',
    //       path: './quanlyluanvansinhvien',
    //       component: './QuanLyThuVien/QuanLyLuanVan',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'KhoaLuan',
    //       icon: 'smile',
    //       path: './quanlykhoaluansinhvien',
    //       component: './QuanLyThuVien/QuanLyKhoaLuan',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //   ],
    // },
    // {
    //   name: 'ThuVien',
    //   icon: 'container',
    //   path: './quanlythuviensinhvien',
    //   access: 'sinhVien',
    //   routes: [
    //     {
    //       name: 'LuanAn',
    //       icon: 'smile',
    //       path: './quanlyluanansinhvien',
    //       component: './QuanLyThuVien/QuanLyLuanAn',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'LuanVan',
    //       icon: 'smile',
    //       path: './quanlyluanvansinhvien',
    //       component: './QuanLyThuVien/QuanLyLuanVan',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //     {
    //       name: 'KhoaLuan',
    //       icon: 'smile',
    //       path: './quanlykhoaluansinhvien',
    //       component: './QuanLyThuVien/QuanLyKhoaLuan',
    //       // access: 'routeFilter',
    //       // maChucNang: 'luan-an:read',
    //     },
    //   ],
    // },
    // {
    //   name: 'HoSoCanBo',
    //   icon: 'idcard',
    //   path: '/hosocanbo',
    //   access: 'nhanVien',
    //   routes: [
    //     {
    //       name: 'SoYeuLyLich',
    //       path: './soyeulylich',
    //       component: './HoSoCanBo/SoYeuLiLich',
    //     },
    //     {
    //       name: 'HopDong',
    //       path: './hopdong',
    //       component: './HoSoCanBo/HopDong',
    //     },
    //     {
    //       name: 'DonXinNghiPhep',
    //       path: './donxinnghiphep',
    //       component: './HoSoCanBo/DonXinNghiPhep',
    //     },
    //     {
    //       name: 'PhieuDanhGiaCaNhan',
    //       path: './phieudanhgiacanhan',
    //       component: './HoSoCanBo/DanhGiaCaNhan',
    //     },
    //   ],
    // },

    ///////////////////////////////
    // KHAO THI
    // {
    //   name: 'KhaoThi',
    //   path: 'khaothi',
    //   icon: 'copy',
    //   routes: [
    //     {
    //       name: 'ThacMacDiem',
    //       path: 'thacmacdiem',
    //       component: './ThacMacDiem/Admin.tsx',
    //       access: 'routeFilter',
    //       maChucNang: 'thac-mac-diem:read',
    //     },
    //     {
    //       name: 'NhapDiem',
    //       path: 'nhapdiem',
    //       component: './importPoint/index.tsx',
    //       access: 'routeFilter',
    //       maChucNang: 'nhap-diem:import',
    //     },
    //     {
    //       name: 'NganHangCauHoi',
    //       path: 'danhsachhocphan',
    //       component: './thionline/danhsachhocphan',
    //       access: 'routeFilter',
    //       maChucNang: 'thi-online-quan-ly-cau-hoi',
    //     },
    //     {
    //       name: 'QuanLyCaThi',
    //       icon: 'FieldTimeOutlined',
    //       path: 'quanlicathi',
    //       component: './Quanlicathi',
    //       access: 'routeFilter',
    //       maChucNang: 'thi-online-ca-thi-by-ky:read-by-ky',
    //     },
    //     {
    //       name: 'XemCaThi',
    //       icon: 'SolutionOutlined',
    //       path: 'xemcathi',
    //       component: './XemCaThi',
    //       access: 'nhanVienAccessFilter',
    //       maChucNang: 'GIAM_THI_TRUC_TUYEN',
    //     },
    //     {
    //       name: 'QuanLyDotThiToeic',
    //       icon: 'FileDoneOutlined',
    //       path: 'quanlydotthitoeic',
    //       access: 'routeFilter',
    //       component: './QuanLyDotThiToeic/QuanLyDot',
    //     },
    //   ],
    // },

    // {
    //   name: 'VanPhongSoNhanVien',
    //   icon: 'PaperClipOutlined',
    //   path: '/vanphongsonhanvien',
    //   routes: [
    //     {
    //       name: 'QuanLyLichTuan',
    //       icon: 'calendar',
    //       path: './lich-tuan',
    //       access: 'routeFilter',
    //       maChucNang: 'lich-tuan:read',
    //       component: './VanPhongSo/QuanLyLichTuan',
    //     },
    //     {
    //       name: 'TaoDon',
    //       path: './taodon/vps',
    //       component: './DichVuMotCuaV2/SinhVien/GuiDon',
    //       access: 'nhanVien',
    //     },
    //     {
    //       hideInMenu: true,
    //       access: 'nhanVien',
    //       path: '/vanphongsonhanvien/taodon/vps/:id',
    //       component: './DichVuMotCuaV2/SinhVien/GuiDon/$id',
    //     },
    //     {
    //       name: 'DonDaGui',
    //       path: './lichsu/vps',
    //       component: './DichVuMotCuaV2/NhanVien/LichSu',
    //       access: 'nhanVien',
    //     },
    //     {
    //       name: 'ChuyenVienDieuPhoiQuanLyDon',
    //       path: './quanlydondieuphoi/vps',
    //       access: 'routeFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //     },
    //     {
    //       name: 'ChuyenVienTiepNhanQuanLyDon',
    //       path: './quanlydonchuyenvien/vps',
    //       access: 'routeFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-my',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //     },
    //   ],
    //   access: 'nhanVien',
    // },

    ///////////////////////////////
    // TAI CHINH - KE TOAN
    // {
    //   name: 'TaiChinhKeToan',
    //   path: 'taichinhketoan',
    //   icon: 'calculator',
    //   routes: [
    //     {
    //       name: 'CongNoAdmin',
    //       path: 'congnoadmin',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'cong-no:read',
    //       routes: [
    //         {
    //           name: 'LoaiThanhToan',
    //           path: './loaithanhtoan',
    //           access: 'adminAccessFilter',
    //           component: './LoaiThanhToan',
    //           maChucNang: 'loai-thanh-toan:read',
    //         },
    //         {
    //           name: 'HoaDon',
    //           path: './hoadon',
    //           access: 'adminAccessFilter',
    //           component: './CongNo/CongNoAdmin',
    //           maChucNang: 'hoa-don:read',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'DoiSoatThanhToan',
    //       path: 'thanhtoan',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'doi-soat-bidv:read',
    //       routes: [
    //         {
    //           name: 'TongQuan',
    //           path: './dashboard',
    //           component: './DoiSoatThanhToan/TongQuan',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'doi-soat-bidv:read',
    //         },
    //         {
    //           name: 'ChiTiet',
    //           path: './chitiet',
    //           component: './DoiSoatThanhToan/ChiTiet',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'doi-soat-bidv:read',
    //         },
    //         {
    //           name: 'SaoKe',
    //           path: './thanhtoansaoke',
    //           component: './DoiSoatThanhToan/SaoKe',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'doi-soat-bidv:read',
    //         },
    //         {
    //           name: 'DoiSoat',
    //           path: './doisoat',
    //           component: './DoiSoatThanhToan/DoiSoat',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'doi-soat-bidv:read',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'QuanLyLePhi',
    //       icon: 'DollarOutlined',
    //       path: './quanlylephi',
    //       component: './QuanLyLePhi/Products/index.tsx',
    //       access: 'adminVaQuanTri',
    //     },
    //   ],
    // },

    /////////////////////////////
    // DICH VU MOT CUA
    // {
    //   name: 'DichVuMotCuaAdmin',
    //   icon: 'AuditOutlined',
    //   path: '/dichvumotcuav2',
    //   access: 'adminVaQuanTri',
    //   routes: [
    //     {
    //       name: 'ThongTinTongHop',
    //       path: './thongtintonghop',
    //       component: './DichVuMotCuaV2/ThongTinTongHop/Admin.tsx',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //     },
    //     {
    //       name: 'QuanLyBieuMau',
    //       path: './quanlybieumau',
    //       component: './DichVuMotCuaV2/QuanLyBieuMau',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'dvmc-thao-tac:read',
    //     },
    //     {
    //       name: 'QuanLyDon',
    //       path: './quanlydonadmin',
    //       component: './DichVuMotCuaV2/QuanLyDon/admin',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //     },
    //   ],
    // },
    // {
    //   name: 'DichVuMotCuaCanBo',
    //   icon: 'AuditOutlined',
    //   path: './dichvumotcuacanbo',
    //   access: 'nhanVien',
    //   routes: [
    //     {
    //       name: 'ThongTinTongHop',
    //       path: './thongtintonghop/quanlydondieuphoi',
    //       component: './DichVuMotCuaV2/ThongTinTongHop',
    //       access: 'accessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //     },
    //     {
    //       name: 'QuanLyBieuMau',
    //       path: './quanlybieumau',
    //       component: './DichVuMotCuaV2/QuanLyBieuMau',
    //       access: 'accessFilter',
    //       maChucNang: 'dvmc-thao-tac:read',
    //     },
    //     {
    //       name: 'ChuyenVienDieuPhoiQuanLyDon',
    //       path: './quanlydondieuphoi',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //       access: 'accessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-all',
    //     },
    //     {
    //       name: 'ChuyenVienTiepNhanQuanLyDon',
    //       path: './quanlydonchuyenvien',
    //       component: './DichVuMotCuaV2/QuanLyDon',
    //       access: 'accessFilter',
    //       maChucNang: 'don-dvmc-thao-tac:read-my',
    //     },
    //   ],
    // },

    /////////////////////////////
    // VAN PHONG SO
    // {
    //   name: 'VanPhongSoAdmin',
    //   icon: 'PaperClipOutlined',
    //   path: '/vanphongso',
    //   access: 'adminVaQuanTri',
    //   routes: [
    //     {
    //       name: 'ThongTinTongHop',
    //       path: './thongtintonghop',
    //       component: './DichVuMotCuaV2/ThongTinTongHop/Admin.tsx',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'QuanLyDichVu',
    //       path: './quanlybieumau',
    //       component: './DichVuMotCuaV2/QuanLyBieuMau',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'QuanLyDon',
    //       path: './quanlydonadmin',
    //       component: './DichVuMotCuaV2/QuanLyDon/admin',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'QuanLyLichTuan',
    //       path: './lich-tuan',
    //       component: './VanPhongSo/QuanLyLichTuan',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'lich-tuan:read',
    //     },
    //     {
    //       name: 'QuanLySuKien',
    //       path: './quanlysukien/sukienchung',
    //       component: './SuKien/QuanLySuKien/index.tsx',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'QuanLyOto',
    //       path: './quanlyoto',
    //       component: './VanPhongSo/QuanLyOto',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'get-list-thong-tin-oto:getPageable',
    //     },
    //     {
    //       name: 'QuanTriXeCong',
    //       path: './quantrixecong',
    //       component: './VanPhongSo/QuanTriXeCong/index.tsx',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'QuanTriPhongHop',
    //       path: './quantriphonghop',
    //       component: './VanPhongSo/QuanTriPhongHop/index.tsx',
    //       access: 'adminVaQuanTri',
    //     },
    //     {
    //       name: 'ThongTinMuonXe',
    //       path: './thongtinmuonxe',
    //       component: './VanPhongSo/ThongTinMuonXe/index.tsx',
    //       access: 'adminVaQuanTri',
    //     },

    //     // {
    //     //   name: 'QuanLyBieuMau',
    //     //   path: './quanlybieumau/vps',
    //     //   component: './DichVuMotCuaV2/QuanLyBieuMau',
    //     //   access: 'adminVaQuanTri',
    //     // },
    //     // {
    //     //   name: 'QuanLyDon',
    //     //   path: './quanlydonadmin/vps',
    //     //   component: './DichVuMotCuaV2/QuanLyDon/admin',
    //     //   access: 'adminVaQuanTri',
    //     // },
    //   ],
    // },

    ///////////////////////////////
    // TO CHUC CAN BO
    // {
    //   name: 'ToChucCanBo',
    //   icon: 'SolutionOutlined',
    //   path: '/tochuccanbo',
    //   component: './ToChucCanBo',
    //   access: 'admin',
    // },

    ////////////////////////////////
    // PCOFFEE
    // {
    //   name: 'PCoffee',
    //   path: './pcoffee',
    //   icon: 'coffee',
    //   access: 'sinhVienVaNhanVien',
    // },
    // {
    //   name: 'QuanLyPCoffee',
    //   path: 'quantripcoffee',
    //   access: 'keToan',
    //   routes: [
    //     {
    //       name: 'quanlydichvu',
    //       path: 'quanlydichvu',
    //       access: 'keToan',
    //       routes: [
    //         {
    //           path: './coffee-manager',
    //           name: 'Coffee',
    //           component: './CoffeeManager',
    //           access: 'keToan',
    //           icon: 'CoffeeOutlined',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'ThongBaoPCoffee',
    //       path: 'thongbaopcoffee',
    //       component: './ThongBaoPCoffee',
    //       access: 'keToan',
    //     },
    //     {
    //       name: 'MemberPCoffee',
    //       path: 'member',
    //       component: './CoffeeManager/Member',
    //       access: 'keToan',
    //     },
    //     {
    //       name: 'RankingPCoffee',
    //       path: 'ranking',
    //       component: './CoffeeManager/RankingMember',
    //       access: 'keToan',
    //     },
    //     {
    //       name: 'BannerPCoffee',
    //       path: 'banner',
    //       component: './CoffeeManager/Banner',
    //       access: 'keToan',
    //     },
    //   ],
    // },

    //////////////////////////////////////////
    // TIEN ICH KHAC
    // {
    //   name: 'TienIchKhac',
    //   icon: 'table',
    //   path: '/tienichkhac',
    //   routes: [
    //     {
    //       name: 'PhanHoi',
    //       path: './phanhoi',
    //       component: './PhanHoi',
    //       access: 'sinhVienVaNhanVien',
    //     },
    //     {
    //       name: 'VanBanHuongDan',
    //       path: './vanbanhuongdan',
    //       component: './VanBanHuongDan',
    //     },
    //     {
    //       name: 'KhaoSatTrucTuyen',
    //       path: './khaosat',
    //       component: './KhaoSatSVGV',
    //       access: 'sinhVienVaNhanVien',
    //     },
    //     {
    //       name: 'KhaiBaoSucKhoe',
    //       path: 'khaibaosuckhoe',
    //       component: './KhaiBaoSucKhoe/User',
    //       access: 'sinhVienVaNhanVien',
    //     },
    //     {
    //       path: 'gioithieu',
    //       name: 'GioiThieu',
    //       component: './BaiVietChung',
    //     },
    //     // {
    //     //   path: 'map',
    //     //   name: 'PTITMap',
    //     // },
    //   ],
    // },

    //////////////////////////////////////
    // QUAN TRI
    // {
    //   name: 'QuanTri',
    //   path: '/quantri',
    //   icon: 'ControlOutlined',
    //   // access: 'nhanVien',
    //   routes: [
    //     {
    //       name: 'DanhGiaGiangVien',
    //       path: 'danhgiagiangvien',
    //       routes: [
    //         {
    //           name: 'QuanLyBieuMau',
    //           path: './quanlybieumau',
    //           component: './DanhGiaGiangVien/QuanLyBieuMau',
    //         },
    //         {
    //           name: 'QuanLyDotDanhGia',
    //           path: './quanlydotdanhgia',
    //           component: './DanhGiaGiangVien/QuanLyDotDanhGia',
    //         },
    //         {
    //           name: 'ThongKeDanhGia',
    //           path: './thongkedanhgia',
    //           component: './DanhGiaGiangVien/ThongKe',
    //         },
    //       ],
    //       access: 'quanTri',
    //     },
    //     {
    //       name: 'BieuMau',
    //       path: 'bieumauv2',
    //       routes: [
    //         {
    //           name: 'QuanLyBieuMau',
    //           path: './quanlybieumau',
    //           component: './BieuMauV2/QuanLyBieuMau',
    //           access: 'adminVaQuanTri',
    //         },
    //         {
    //           name: 'QuanLyDot',
    //           path: './quanlydot',
    //           component: './BieuMauV2/QuanLyDot',
    //           access: 'adminVaQuanTri',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'TinTuc',
    //       path: 'quantritintuc',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'tin-tuc:create',
    //       routes: [
    //         {
    //           name: 'ChuDeChung',
    //           path: './chude',
    //           component: './DanhMuc/ChuDe',
    //         },
    //         {
    //           name: 'TinTuc',
    //           path: './tintuc',
    //           component: './DanhMuc/TinTuc',
    //         },
    //       ],
    //     },
    //     // {
    //     //   name: 'BieuMau',
    //     //   path: 'bieumau',
    //     //   access: 'adminVaQuanTri',
    //     //   routes: [
    //     //     // {
    //     //     //   name: 'KhaoSat',
    //     //     //   path: './khaosat',
    //     //     //   component: './BieuMau/KhaoSat',
    //     //     //   access: 'adminVaQuanTri',
    //     //     // },
    //     //     {
    //     //       name: 'TracNghiem',
    //     //       path: './tracnghiem',
    //     //       component: './BieuMau/TracNghiem',
    //     //       access: 'adminVaQuanTri',
    //     //     },
    //     //     {
    //     //       name: 'KhaiBaoSucKhoe',
    //     //       path: './khaibaosuckhoe',
    //     //       component: './BieuMau/KhaiBaoSucKhoe',
    //     //       access: 'adminVaQuanTri',
    //     //     },
    //     //   ],
    //     // },
    //     {
    //       name: 'LopHanhChinhAdmin',
    //       path: './lophanhchinhadmin',
    //       component: './LopHanhChinh/Admin',
    //       access: 'adminAccessFilter',
    //       maChucNang: 'lop-hanh-chinh:read',
    //     },
    //     // {
    //     //   name: 'CoCauToChuc',
    //     //   icon: 'ApartmentOutlined',
    //     //   path: './cocautochuc',
    //     //   component: './CoCauToChuc',
    //     //   access: 'routeFilter',
    //     //   maChucNang: 'co-cau-to-chuc:read',
    //     // },
    //     // {
    //     //   name: 'QuanLyTaiKhoan',
    //     //   icon: 'UserOutlined',
    //     //   path: './quanlytaikhoan',
    //     //   component: './QuanLyTaiKhoan',
    //     //   access: 'routeFilter',
    //     //   maChucNang: 'tai-khoan:read',
    //     // },
    //     // {
    //     //   name: 'QuanLyTaiKhoan',
    //     //   icon: 'UserOutlined',
    //     //   path: '/quanlytaikhoan',
    //     //   component: './QuanLyTaiKhoan',
    //     //   access: 'admin',
    //     // },

    //     {
    //       name: 'PhanQuyen',
    //       path: 'phanquyen',
    //       access: 'admin',
    //       routes: [
    //         {
    //           name: 'NhomVaiTro',
    //           path: './nhomvaitro',
    //           access: 'admin',
    //           component: './PhanQuyen/NhomVaiTro',
    //         },
    //         {
    //           name: 'ChucNang',
    //           path: './phanchucnang',
    //           access: 'admin',
    //           component: './PhanQuyen',
    //         },
    //         {
    //           name: 'PhanNhom',
    //           path: './phannhom',
    //           access: 'admin',
    //           component: './PhanQuyen/UserQLDT',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'QuanTriTienIchKhac',
    //       path: 'tienichkhac',
    //       routes: [
    //         {
    //           name: 'QuanTriPhanHoi',
    //           path: './quanlyphanhoihoidap',
    //           maChucNang: 'phan-hoi:read',
    //           access: 'adminAccessFilter',
    //           routes: [
    //             {
    //               name: 'TatCaPhanHoi',
    //               path: './all',
    //               component: './PhanHoi/Admin.tsx',
    //             },
    //             {
    //               name: 'PhanHoiDonVi',
    //               path: './guidentoi',
    //               component: './PhanHoi/GuiDenToi.tsx',
    //             },
    //           ],
    //         },
    //         {
    //           name: 'VanBanHuongDan',
    //           path: 'quanlyvanbanhuongdan',
    //           component: './VanBanHuongDan/Admin.tsx',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'thu-muc-van-ban:read',
    //         },
    //         {
    //           name: 'KhaiBaoSucKhoe',
    //           path: 'quanlykhaibaosuckhoe',
    //           component: './KhaiBaoSucKhoe/Admin.tsx',
    //           access: 'adminAccessFilter',
    //           maChucNang: 'khai-bao-suc-khoe:read',
    //         },
    //       ],
    //     },
    //     {
    //       name: 'CauHinh',
    //       path: './cauhinh',
    //       access: 'admin',
    //       component: './CauHinh',
    //     },
    //   ],
    // },

    // TAI CHINH
    {
      name: 'TaiChinh',
      path: '/tai-chinh',
      icon: 'DollarOutlined',
      // access: 'nhanVien',
      routes: [
        {
          name: 'Thu',
          path: 'thu',
          // access: 'admin',
          routes: [
            {
              name: 'NguonThu',
              path: './nguon-thu',
              // access: 'admin',
              component: './TaiChinh/Thu/TaiChinhNguonThu',
            },
            {
              name: 'KhoanThu',
              path: './khoan-thu',
              // access: 'admin',
              component: './TaiChinh/Thu/KhoanThu',
            },
            {
              name: 'MucThu',
              path: './muc-thu',
              // access: 'admin',
              component: './TaiChinh/Thu/MucThu',
            },
            {
              name: 'DotThu',
              path: './dot-thu',
              // access: 'admin',
              component: './TaiChinh/Thu/DotThu',
            },
            {
              name: 'ChiTietThu',
              path: './chi-tiet-thu',
              // access: 'admin',
              component: './TaiChinh/Thu/ChiTietThu',
            },
          ],
        },
        {
          name: 'Chi',
          path: 'chi',
          // access: 'admin',
          routes: [
            {
              name: 'NguonChi',
              path: './nguon-chi',
              // access: 'admin',
              component: './TaiChinh/Chi/TaiChinhNguonChi',
            },
            {
              name: 'KhoanChi',
              path: './khoan-chi',
              // access: 'admin',
              component: './TaiChinh/Chi/KhoanChi',
            },
            {
              name: 'MucChi',
              path: './muc-chi',
              // access: 'admin',
              component: './TaiChinh/Chi/MucChi',
            },
            {
              name: 'DotChi',
              path: './dot-chi',
              // access: 'admin',
              component: './TaiChinh/Chi/DotChi',
            },
            {
              name: 'ChiTietChi',
              path: './chi-tiet-chi',
              // access: 'admin',
              component: './TaiChinh/Chi/ChiTietChi',
            },
          ],
        },
        {
          name: 'Quy',
          path: './quy',
          // access: 'admin',
          component: './TaiChinh/Quy',
        },
        {
          name: 'BaoCaoThongKe',
          path: './bao-cao-thong-ke',
          // access: 'admin',
          component: './TaiChinh/BaoCaoThongKe',
        },
      ],
    },

    //trang hiển thị popup chi tiết thông tin từng xe trong quản lý xe
    // {
    //   name: 'ChiTietXePublic',
    //   path: '/chitietxe/public/:id',
    //   component: './VanPhongSo/QuanLyOto/ViewPopupPublic.tsx',
    //   layout: false,
    //   hideInMenu: true,
    // },

    // {
    //   name: 'Quản lý sách ED',
    //   icon: 'BookOutlined',
    //   path: '/quanlysached',
    //   component: './QuanLySachEd/QuanLyDot',
    //   access: 'adminVaQuanTri',
    //   // routes: [
    //   //   {
    //   //     path: './quanlydoted',
    //   //     name: 'Quản lý đợt ED',
    //   //     component: './QuanLySachEd/QuanLyDot',
    //   //   },
    //   //   {
    //   //     path: './quanlytaikhoaned',
    //   //     name: 'Quản lý tài khoản ED',
    //   //     component: './QuanLySachEd/QuanLyTaiKhoan',
    //   //   },
    //   // ],
    // },
    // {
    //   name: 'Đăng ký sách ED',
    //   icon: 'BookOutlined',
    //   path: './dangkysached',
    //   access: 'sinhVien',
    //   component: './QuanLySachEd/DangKySach',
    // },

    {
      path: '/notification',
      component: './ThongBao/NotifOneSignal',
      layout: false,
      hideInMenu: true,
    },

    {
      path: '/',
      redirect: '/user/login',
    },
    {
      component: '404',
    },
  ],
  // Theme for antd: https://ant.design/docs/react/customize-theme-cn
  theme: {
    'primary-color': defaultSettings.primaryColor,
    'border-radius-base': '8px',
  },
  // esbuild is father build tools
  // https://umijs.org/plugins/plugin-esbuild
  esbuild: {},
  title: false,
  ignoreMomentLocale: true,
  proxy: proxy[REACT_APP_ENV || 'dev'],
  manifest: {
    basePath: '/',
  },
  // Fast Refresh 热更新
  fastRefresh: {},

  nodeModulesTransform: {
    type: 'none',
  },
  // mfsu: {},
  webpack5: {},
  exportStatic: {},
});
