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
				component: './TaiChinh/Thu/NguonThu',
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
				routes: [
					{
						name: 'MucThuChung',
						path: './chung',
						// access: 'admin',
						component: './TaiChinh/Thu/MucThu',
					},
					{
						name: 'MucThuHocPhi',
						path: './hoc-phi',
						// access: 'admin',
						component: './DaoTao/MucThuHocPhi',
					},
					{
						name: 'MucThuKyTucXa',
						path: './ky-tuc-xa',
						// access: 'admin',
						component: './Slink/MucThu',
					},
				],
			},
			{
				name: 'DotThu',
				path: './dot-thu',
				// access: 'admin',
				component: './TaiChinh/Thu/DotThu',
			},
			{
				name: 'PhieuThu',
				path: './phieu-thu',
				// access: 'admin',
				component: './TaiChinh/Thu/HoaDon',
			},
			{
				name: 'LichSuThanhToan',
				path: './lich-su-thanh-toan',
				// access: 'admin',
				component: './TaiChinh/Thu/GiaoDich',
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
			// {
			// 	name: 'NguonChi',
			// 	path: './nguon-chi',
			// 	// access: 'admin',
			// 	component: './TaiChinh/Chi/TaiChinhNguonChi',
			// },
			// {
			// 	name: 'KhoanChi',
			// 	path: './khoan-chi',
			// 	// access: 'admin',
			// 	component: './TaiChinh/Chi/KhoanChi',
			// },
			// {
			// 	name: 'MucChi',
			// 	path: './muc-chi',
			// 	// access: 'admin',
			// 	component: './TaiChinh/Chi/MucChi',
			// },
			{
				name: 'LuongCoBan',
				path: './luong-co-ban',
				// access: 'admin',
				// component: './BangLuong/components/LuongCoBan',
				routes: [
					{
						path: './',
						component: './BangLuong/components/LuongCoBan',
						hideInMenu: true,
					},
					{
						path: './:id',
						hideInMenu: true,
						component: './BangLuong/$id.tsx',
					},
				],
			},
			{
				name: 'ThanhToanLamThemGio',
				path: './thanh-toan-lam-them-gio',
				// access: 'admin',
				// component: './BangLuong/components/ThanhToanLamThemGio',
				routes: [
					{
						path: './',
						component: './BangLuong/components/ThanhToanLamThemGio',
						hideInMenu: true,
					},
					{
						path: './:id',
						hideInMenu: true,
						component: './BangLuong/$id.tsx',
					},
				],
			},
      {
        name: 'BangLuong',
        path: './bang-luong',
        // access: 'admin',
        // component: './BangLuong/components/ThanhToanLamThemGio',
        routes: [
          {
            path: './',
            component: './BangLuong',
            hideInMenu: true,
          },
        ],
      },
			{
				path: './luong-tang-them',
				name: 'LuongTangThem',
				// component: './BangLuong/PhaseSecond',
				routes: [
					{
						path: './',
						component: './BangLuong/components/LuongTangThem',
						hideInMenu: true,
					},
					{
						path: './:id',
						hideInMenu: true,
						component: './BangLuong/$id.tsx',
					},
				],
			},
			// {
			// 	name: 'DotChi',
			// 	path: './dot-chi',
			// 	// access: 'admin',
			// 	component: './TaiChinh/Chi/DotChi',
			// },
			// {
			// 	name: 'ChiTietChi',
			// 	path: './chi-tiet-chi',
			// 	// access: 'admin',
			// 	component: './TaiChinh/Chi/ChiTietChi',
			// },
		],
	},

	{
		name: 'UuDaiThanhToan',
		path: './uu-dai-thanh-toan',
		icon: 'ContainerOutlined',
		routes: [
			{
				name: 'DanhSachUuDai',
				path: 'danh-sach-uu-dai',
				component: './DanhMuc/UuDaiThanhToan',
			},
			{
				name: 'UuDaiUser',
				path: 'sinh-vien-uu-dai',
				component: './DanhMuc/UuDaiThanhToan/UuDaiUser',
			},
		],
	},

	//Kế hoạch hoạt động
	{
		name: 'KeHoachHoatDong',
		path: './ke-hoach-hoat-dong',
		icon: 'OrderedListOutlined',
		component: './KeHoachHoatDong/KeHoachHoatDong',
	},

	{
		path: 'bang-luong',
		name: 'DanhMuc',
		icon: 'FileDoneOutlined',
		// component: './BangChamCong',
		routes: [
			// {
			// 	path: 'bang-luong-page',
			// 	name: 'BangLuong',
			// 	// component: './BangLuong',
			// 	// hideInMenu: true,
			// 	routes: [
			// 		{
			// 			path: './',
			// 			component: './BangLuong',
			// 			hideInMenu: true,
			// 		},
			// 		{
			// 			path: './:id',
			// 			hideInMenu: true,
			// 			component: './BangLuong/$id.tsx',
			// 		},
			// 	],
			// },
			// {
			// 	path: 'bang-luong-dot-2',
			// 	name: 'PhaseSecond',
			// 	component: './BangLuong/PhaseSecond',
			// },
			{
				path: 'danh-muc',
				name: 'DanhMuc',
				component: './DanhMuc/BangLuong',
			},
			// {
			// 	path: 'phu-cap',
			// 	name: 'PhuCap',
			// 	routes: [
			// 		{
			// 			path: 'phucapantrua',
			// 			name: 'PhuCapAnTrua',
			// 			component: './BangLuong/PhuCap/PhuCapAnTrua',
			// 		},
			// 		{
			// 			path: 'phucaphocvien',
			// 			name: 'PhuCapHocVien',
			// 			component: './BangLuong/PhuCap/PhuCapHocVien',
			// 		},
			// 		{
			// 			path: 'phucapkhoan',
			// 			name: 'PhuCapKhoan',
			// 			component: './BangLuong/PhuCap/PhuCapKhoan',
			// 		},
			// 		{
			// 			path: 'phucaptangthem',
			// 			name: 'PhuCapTangThem',
			// 			component: './BangLuong/PhuCap/PhuCapTangThem',
			// 		},
			// 	],
			// },
			{
				path: 'cau-hinh',
				name: 'CauHinh',
				component: './DanhMuc/BangLuong/CauHinh',
			},
		],
	},

	//DICH VU HANH CHINH
	{
		path: 'quan-ly-don',
		name: 'QuanLyDon',
		icon: 'OrderedListOutlined',
		routes: [
			{
				path: 'xu-ly',
				name: 'XuLy',
				component: './QuyTrinhDong/TiepNhanDieuPhoiQuyTrinh/TiepNhan',
			},
		],
	},

	// {
	// 	name: 'Quy',
	// 	path: './quy',
	// 	// access: 'admin',
	// 	icon: 'BankOutlined',
	// 	component: './TaiChinh/Quy',
	// },
	// {
	// 	name: 'BaoCaoThongKe',
	// 	path: './bao-cao-thong-ke',
	// 	// access: 'admin',
	// 	icon: 'FileWordOutlined',
	// 	component: './TaiChinh/BaoCaoThongKe',
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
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
