export default [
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
    path: '/gioi-thieu',
    name: 'About',
    component: './TienIch/GioiThieu',
    hideInMenu: true,
  },

  // TAI CHINH

  {
    name: 'Thu',
    path: 'thu',
    icon: 'ImportOutlined',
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
      {
        name: 'DoiSoat',
        path: './doi-soat',
        // access: 'admin',
        component: './TaiChinh/Thu/DoiSoat',
      },
    ],
  },
  {
    name: 'Chi',
    path: 'chi',
    // access: 'admin',
    icon: 'ExportOutlined',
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
    icon: 'BankOutlined',
    component: './TaiChinh/Quy',
  },
  {
    name: 'BaoCaoThongKe',
    path: './bao-cao-thong-ke',
    // access: 'admin',
    icon: 'FileWordOutlined',
    component: './TaiChinh/BaoCaoThongKe',
  },

  {
    path: '/notification',
    component: './ThongBao/NotifOneSignal',
    layout: false,
    hideInMenu: true,
  },
  {
    path: '/',
  },
  {
    path: '/403',
    component: './exception/403/403Page',
    layout: false,
  },
  {
    component: './exception/404',
  },
];
