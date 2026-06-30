export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: 'user/Login',
			},
		],
	},

	// GROUP TITLE
	{
		name: 'DashboardGroup',
		path: '/__group__/dashboard',
		disabled: true,
	},

	///////////////////////////////////

	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: 'TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: 'TienIch/GioiThieu',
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
				path: 'muc-thu',
				routes: [
					{
						name: 'MucThuChung',
						path: 'chung',
						component: 'TaiChinh/Thu/MucThu',
					},
					{
						name: 'MucThuHocPhi',
						path: 'hoc-phi',
						component: 'DaoTao/MucThuHocPhi',
					},
					{
						name: 'HocPhiNhuCau',
						path: 'hoc-phi-nhu-cau',
						component: 'DaoTao/MucThuHocPhi/HocPhiNhuCau',
					},
					{
						name: 'MucThuKyTucXa',
						path: 'ky-tuc-xa',
						component: 'Slink/MucThu',
					},
				],
				access: 'accessFilter',
				maChucNang: 'tai-chinh|thu|muc-thu',
			},
			{
				name: 'DotThu',
				path: 'dot-thu',
				component: 'TaiChinh/Thu/DotThu',
				access: 'manyAccessFilter',
				listChucNang: ['tai-chinh|thu|dot-thu', 'tai-chinh|all-partition'],
			},
			{
				name: 'PhieuThu',
				path: 'phieu-thu',
				component: 'TaiChinh/Thu/HoaDon',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|thu|phieu-thu',
			},

			{
				name: 'SinhVienMienKhoanThu',
				path: 'hoan-nop',
				component: 'DaoTao/SvMienKhoanThu',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|sv-hoan-nop-tien',
			},
			{
				name: 'CongNoSinhVien',
				path: 'cong-no-sinh-vien',
				component: 'TaiChinh/Thu/CongNoSinhVien',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|cong-no-sinh-vien',
			},
			{
				name: 'GiaoDich',
				path: 'giao-dich',
				routes: [
					{
						name: 'LichSuThanhToan',
						path: 'lich-su-thanh-toan',
						component: 'TaiChinh/Thu/GiaoDich',
						access: 'accessFilter',
						maChucNang: 'tai-chinh|thu|lich-su-thanh-toan',
					},
					{
						name: 'HoanTien',
						path: 'hoan-tien',
						component: 'TaiChinh/Thu/GiaoDich/HoanTien.tsx',
						access: 'accessFilter',
						maChucNang: 'tai-chinh|thu|lich-su-thanh-toan',
					},
					{
						name: 'DoiSoat',
						path: 'doi-soat',
						component: 'TaiChinh/Thu/DoiSoat',
						access: 'accessFilter',
						maChucNang: 'tai-chinh|thu|doi-soat',
					},
				],
			},
			{
				name: 'UuDaiThanhToan',
				path: 'uu-dai-thanh-toan',
				icon: 'ContainerOutlined',
				component: 'DanhMuc/UuDaiThanhToan/Menu.tsx',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|thu|uu-dai-thanh-toan',
			},

			{
				name: 'HoaDonDienTu',
				path: 'hoa-don-dien-tu',
				component: 'TaiChinh/Thu/HoaDon/HoaDonDienTu',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|hoa-don-dien-tu',
			},
		],
	},

	// THỐNG KÊ THU HỘ BIDV
	// {
	// 	name: 'DoiSoatThanhToan',
	// 	path: 'doi-soat-thanh-toan',
	// 	icon: 'bank',
	// 	access: 'accessFilter',
	// 	maChucNang: 'tai-chinh|doi-soat-thanh-toan',
	// 	routes: [
	// 		{
	// 			name: 'TongQuan',
	// 			path: 'dashboard',
	// 			component: 'ThongKeThuHo/TongQuan',
	// 		},
	// 		// {
	// 		// 	name: 'ChiTiet',
	// 		// 	path: 'chi-tiet',
	// 		// 	component: 'ThongKeThuHo/ChiTiet',
	// 		// },
	// 		// {
	// 		// 	name: 'SaoKe',
	// 		// 	path: 'thanh-toan-sao-ke',
	// 		// 	component: 'ThongKeThuHo/SaoKe',
	// 		// },
	// 		// {
	// 		// 	name: 'DoiSoat',
	// 		// 	path: 'doi-soat',
	// 		// 	component: 'ThongKeThuHo/DoiSoat',
	// 		// },
	// 	],
	// },

	{
		name: 'Chi',
		path: 'chi',
		icon: 'ExportOutlined',
		routes: [
			// {
			// 	name: 'NguonChi',
			// 	path: 'nguon-chi',
			// 	// access: 'admin',
			// 	component: 'TaiChinh/Chi/TaiChinhNguonChi',
			// },
			// {
			// 	name: 'KhoanChi',
			// 	path: 'khoan-chi',
			// 	// access: 'admin',
			// 	component: 'TaiChinh/Chi/KhoanChi',
			// },
			// {
			// 	name: 'MucChi',
			// 	path: 'muc-chi',
			// 	// access: 'admin',
			// 	component: 'TaiChinh/Chi/MucChi',
			// },
			{
				name: 'TongHopLuong',
				path: 'tong-hop',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|tong-hop',
				routes: [
					{
						path: '',
						component: 'BangLuong/TongHopChiTiet',
						hideInMenu: true,
					},
					{
						path: ':id',
						hideInMenu: true,
						component: 'BangLuong/TongHopChiTiet/$id.tsx',
					},
				],
			},
			{
				name: 'LuongCoBan',
				path: 'luong-co-ban',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|luong-co-ban',
				// access: 'admin',
				// component: 'BangLuong/components/LuongCoBan',
				routes: [
					{
						path: '',
						component: 'BangLuong/components/LuongCoBan',
						hideInMenu: true,
					},
					{
						path: ':id',
						hideInMenu: true,
						component: 'BangLuong/$id.tsx',
					},
				],
			},
			{
				name: 'ThanhToanLamThemGio',
				path: 'thanh-toan-lam-them-gio',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|thanh-toan-lam-them-gio',
				// access: 'admin',
				// component: 'BangLuong/components/ThanhToanLamThemGio',
				routes: [
					{
						path: '',
						component: 'BangLuong/components/ThanhToanLamThemGio',
						hideInMenu: true,
					},
					{
						path: ':id',
						hideInMenu: true,
						component: 'BangLuong/$id.tsx',
					},
				],
			},
			{
				name: 'BangLuong',
				path: 'bang-luong',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|bang-luong',
				// access: 'admin',
				// component: 'BangLuong/components/ThanhToanLamThemGio',
				routes: [
					{
						path: '',
						component: 'BangLuong',
						hideInMenu: true,
					},
				],
			},
			{
				path: 'luong-tang-them',
				name: 'LuongTangThem',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|luong-tang-them',
				// component: 'BangLuong/PhaseSecond',
				routes: [
					{
						path: '',
						component: 'BangLuong/components/LuongTangThem',
						hideInMenu: true,
					},
					{
						path: ':id',
						hideInMenu: true,
						component: 'BangLuong/$id.tsx',
					},
				],
			},
			{
				path: 'quyet-toan-luong-tang-them',
				name: 'QuyetToan',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|luong-tang-them',
				// component: 'BangLuong/PhaseSecond',
				routes: [
					{
						path: '',
						component: 'BangLuong/QuyetToan',
						hideInMenu: true,
					},
					{
						path: ':id',
						hideInMenu: true,
						component: 'BangLuong/$id.tsx',
					},
				],
			},
			{
				name: 'PhanCongChuyenVienKHHĐ',
				path: 'phan-cong-chuyen-vien',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|ke-hoach-hoat-dong|phan-chuyen-vien',
				// access: 'admin',
				component: 'KeHoachHoatDong/PhanCongChuyenVien',
			},
			{
				name: 'DuyetDuTooan',
				path: 'duyet-du-toan',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|duyet-du-toan',
				// access: 'admin',
				component: 'KeHoachHoatDong/KeHoachHoatDong',
			},
			{
				name: 'MucChi',
				path: 'muc-chi',
				// access: 'admin',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|chi|muc-chi',
				component: 'TaiChinh/Chi/MucChi',
			},
			// {
			// 	name: 'DotChi',
			// 	path: 'dot-chi',
			// 	component: 'TaiChinh/Chi/DotChi',
			// },
			// {
			// 	name: 'ChiTietChi',
			// 	path: 'chi-tiet-chi',
			// 	component: 'TaiChinh/Chi/ChiTietChi',
			// },
		],
	},

	// GROUP TITLE
	{
		name: 'OtherGroup',
		path: '/__group__/other',
		disabled: true,
	},

	//DICH VU HANH CHINH
	{
		path: 'quan-ly-don',
		name: 'QuanLyDon',
		icon: 'OrderedListOutlined',
		routes: [
			{
				path: 'xu-ly-don',
				name: 'XuLy',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|quan-ly-don|xu-ly',
				component: 'QuyTrinhDong/TiepNhanDieuPhoiQuyTrinh/TiepNhan',
			},
		],
	},

	// THONG BAO
	{
		name: 'TuongTac',
		icon: 'bell',
		path: '/tuong-tac',
		access: 'accessFilter',
		maChucNang: 'tai-chinh|thong-bao',
		routes: [
			// {
			// 	name: 'Tags',
			// 	icon: 'bell',
			// 	path: 'tags',
			// 	component: 'ThongBao/Tags',
			// },
			{
				name: 'ThongBao',
				icon: 'bell',
				path: 'thong-bao',
				component: 'ThongBao',
			},

			{
				name: 'GuiEmail',
				icon: 'bell',
				path: 'gui-email',
				component: 'ThongBao/ThongBaoEmail.tsx',
			},
		],
	},

	// {
	// 	name: 'Quy',
	// 	path: 'quy',
	// 	// access: 'admin',
	// 	icon: 'BankOutlined',
	// 	component: 'TaiChinh/Quy',
	// },
	// {
	// 	name: 'BaoCaoThongKe',
	// 	path: 'bao-cao-thong-ke',
	// 	// access: 'admin',
	// 	icon: 'FileWordOutlined',
	// 	component: 'TaiChinh/BaoCaoThongKe',
	// },

	// DANH MỤC
	{
		path: 'danh-muc',
		name: 'DanhMuc',
		icon: 'FileDoneOutlined',
		// component: 'BangChamCong',
		routes: [
			// {
			// 	path: 'bang-luong-page',
			// 	name: 'BangLuong',
			// 	// component: 'BangLuong',
			// 	// hideInMenu: true,
			// 	routes: [
			// 		{
			// 			path: '',
			// 			component: 'BangLuong',
			// 			hideInMenu: true,
			// 		},
			// 		{
			// 			path: ':id',
			// 			hideInMenu: true,
			// 			component: 'BangLuong/$id.tsx',
			// 		},
			// 	],
			// },
			// {
			// 	path: 'bang-luong-dot-2',
			// 	name: 'PhaseSecond',
			// 	component: 'BangLuong/PhaseSecond',
			// },
			{
				path: 'bang-luong',
				name: 'BangLuong',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|danh-muc',
				component: 'DanhMuc/BangLuong',
			},
			// {
			// 	path: 'phu-cap',
			// 	name: 'PhuCap',
			// 	routes: [
			// 		{
			// 			path: 'phucapantrua',
			// 			name: 'PhuCapAnTrua',
			// 			component: 'BangLuong/PhuCap/PhuCapAnTrua',
			// 		},
			// 		{
			// 			path: 'phucaphocvien',
			// 			name: 'PhuCapHocVien',
			// 			component: 'BangLuong/PhuCap/PhuCapHocVien',
			// 		},
			// 		{
			// 			path: 'phucapkhoan',
			// 			name: 'PhuCapKhoan',
			// 			component: 'BangLuong/PhuCap/PhuCapKhoan',
			// 		},
			// 		{
			// 			path: 'phucaptangthem',
			// 			name: 'PhuCapTangThem',
			// 			component: 'BangLuong/PhuCap/PhuCapTangThem',
			// 		},
			// 	],
			// },
			{
				name: 'NguonThu',
				path: 'nguon-thu',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|nguon-thu',
				component: 'TaiChinh/Thu/NguonThu',
			},
			{
				name: 'KhoanThu',
				path: 'khoan-thu',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|khoan-thu',
				component: 'TaiChinh/Thu/KhoanThu',
			},
			{
				name: 'NguonChi',
				path: 'nguon-chi',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|nguon-chi',
				component: 'TaiChinh/Chi/TaiChinhNguonChi',
			},
			{
				name: 'KhoanChi',
				path: 'khoan-chi',
				routes: [
					{
						name: 'KhoanChi',
						path: 'khoan-chi',
						access: 'accessFilter',
						maChucNang: 'tai-chinh|bang-luong|khoan-chi',
						component: 'TaiChinh/Chi/KhoanChi',
					},
					{
						name: 'KeHoachHoatDong',
						path: 'ke-hoach-hoat-dong',
						component: 'TaiChinh/Chi/KeHoachHoatDong',
						access: 'accessFilter',
						maChucNang: 'tai-chinh|khoan-chi|khhd',
					},
				],
			},
			{
				path: 'bieu-thue',
				name: 'BieuThue',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|nguon-chi',
				component: 'DanhMuc/BieuThue',
			},
		],
	},

	// CẤU HÌNH HỆ THỐNG
	{
		name: 'CauHinh',
		path: 'cau-hinh',
		icon: 'control',
		routes: [
			{
				path: 'bang-luong',
				name: 'BangLuong',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|bang-luong|cau-hinh',
				component: 'DanhMuc/BangLuong/CauHinh',
			},
			// {
			// 	path: 'thanh-toan',
			// 	name: 'ThanhToan',
			// 	component: 'TaiChinh/Thu/CaiDat',
			// },
			{
				path: 'hinh-thuc-thanh-toan',
				name: 'HinhThucThanhToan',
				component: 'DanhMuc/HinhThucThanhToan',
				access: 'accessFilter',
				maChucNang: 'tai-chinh|cau-hinh|hinh-thuc-thanh-toan',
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
				access: 'accessFilter',
				maChucNang: 'tai-chinh|quan-ly-don|xy-ly',
				component: 'QuyTrinhDong/TiepNhanDieuPhoiQuyTrinh/TiepNhan',
			},
		],
	},

	// {
	// 	name: 'Quy',
	// 	path: 'quy',
	// 	// access: 'admin',
	// 	icon: 'BankOutlined',
	// 	component: 'TaiChinh/Quy',
	// },
	// {
	// 	name: 'BaoCaoThongKe',
	// 	path: 'bao-cao-thong-ke',
	// 	// access: 'admin',
	// 	icon: 'FileWordOutlined',
	// 	component: 'TaiChinh/BaoCaoThongKe',
	// },

	{
		path: '/notification',
		routes: [
			{
				path: 'subscribe',
				exact: true,
				component: 'ThongBao/Subscribe',
			},
			{
				path: 'check',
				exact: true,
				component: 'ThongBao/Check',
			},
			{
				path: '',
				exact: true,
				component: 'ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
		redirect: '/dashboard',
	},
	{
		path: '/403',
		component: 'exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: 'exception/DangCapNhat',
		layout: false,
	},
	{
		path: '/*',
		component: 'exception/404',
		layout: false,
	},
];
