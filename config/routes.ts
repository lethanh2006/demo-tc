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
		routes: [
			{
				name: 'MucThu',
				path: './muc-thu',
				routes: [
					{
						name: 'MucThuChung',
						path: './chung',
						component: './TaiChinh/Thu/MucThu',
					},
					{
						name: 'MucThuHocPhi',
						path: './hoc-phi',
						component: './DaoTao/MucThuHocPhi',
					},
					{
						name: 'HocPhiNhuCau',
						path: './hoc-phi-nhu-cau',
						component: './DaoTao/MucThuHocPhi/HocPhiNhuCau.tsx',
					},
					{
						name: 'MucThuKyTucXa',
						path: './ky-tuc-xa',
						component: './Slink/MucThu',
					},
				],
			},
			{
				name: 'DotThu',
				path: './dot-thu',
				component: './TaiChinh/Thu/DotThu',
			},
			{
				name: 'PhieuThu',
				path: './phieu-thu',
				component: './TaiChinh/Thu/HoaDon',
			},
			{
				name: 'LichSuThanhToan',
				path: './lich-su-thanh-toan',
				component: './TaiChinh/Thu/GiaoDich',
			},
			{
				name: 'DoiSoat',
				path: './doi-soat',
				component: './TaiChinh/Thu/DoiSoat',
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
		],
	},
	{
		name: 'Chi',
		path: 'chi',
		icon: 'ExportOutlined',
		routes: [
			{
				name: 'MucChi',
				path: './muc-chi',
				component: './TaiChinh/Chi/MucChi',
			},
			// {
			// 	name: 'DotChi',
			// 	path: './dot-chi',
			// 	component: './TaiChinh/Chi/DotChi',
			// },
			// {
			// 	name: 'ChiTietChi',
			// 	path: './chi-tiet-chi',
			// 	component: './TaiChinh/Chi/ChiTietChi',
			// },
		],
	},

	//Kế hoạch hoạt động
	{
		name: 'KeHoachHoatDong',
		path: './ke-hoach-hoat-dong',
		icon: 'OrderedListOutlined',
		component: './KeHoachHoatDong/KeHoachHoatDong',
	},

	// DANH MỤC
	{
		name: 'DanhMuc',
		path: './danh-muc',
		icon: 'copy',
		routes: [
			{
				name: 'NguonThu',
				path: './nguon-thu',
				component: './TaiChinh/Thu/NguonThu',
			},
			{
				name: 'KhoanThu',
				path: './khoan-thu',
				component: './TaiChinh/Thu/KhoanThu',
			},
			{
				name: 'NguonChi',
				path: './nguon-chi',
				component: './TaiChinh/Chi/TaiChinhNguonChi',
			},
			{
				name: 'KhoanChi',
				path: './khoan-chi',
				component: './TaiChinh/Chi/KhoanChi',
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
