import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import { exportKeHoachHoatDong } from '@/services/KeHoachNam';
import {
	EDoiTuongKinhPhi,
	ELoaiPhongBan,
	ETrangThaiDieuPhoiPhongTaiChinh,
	ETrangThaiKeHoachHoatDong,
	colorTrangThaiDieuPhoiPhongTaiChinh,
	colorTrangThaiKeHoachHoatDong,
	mapDoiTuongKinhPhi,
	mapTrangThaiDieuPhoiPhongTaiChinh,
	mapTrangThaiKeHoachHoatDong,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import {
	CheckOutlined,
	DownloadOutlined,
	EditOutlined,
	MenuOutlined,
	MessageOutlined,
	RollbackOutlined,
	SendOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Modal, Popconfirm, Popover, Space, Tabs, Tag } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import YKienNoiBoDuToanPage from './DuToanKinhPhi/YKienNoiBoDuToan';
import CardFormKeHoachHoatDong from './components/CardForm';
import ModalGuiChuyenVien from './components/ModalChuyenVien';
import ConfirmDuyetKeHoachHoatDong from './components/ModalDuyet';
import ModalYKienHeHoachHoatDong from './components/ModalYKien';
import StatKeHoachHoatDong from './components/Stat';

const KeHoachHoatDongPage = () => {
	const intl = useIntl();
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const {
		getModel,
		page,
		limit,
		setEdit,
		setIsView,
		setVisibleForm,
		setRecord,
		setVisibleGuiChuyenVien,
		xacNhanXuLyKHHĐModel,
		getByIdModel,
	} = useModel('kehoachnam.kehoachhoatdong');
	const { thongKeTrangThaiKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { getThongTinCaNhan, dataUser } = useModel('tochucnhansu.nhansu');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiKeHoachHoatDong>();
	const [visibleYKien, setVisibleYKien] = useState<boolean>(false);
	const [visibleGhiChu, setVisibleGhiChu] = useState<boolean>(false);
	const [activeTab, setActiveTab] = useState<ETrangThaiDieuPhoiPhongTaiChinh>(
		ETrangThaiDieuPhoiPhongTaiChinh.CHUA_XU_LY,
	);
	const isTruongPhoPhong = useCheckAccess('tai-chinh|ke-hoach-hoat-dong|phan-chuyen-vien');
	const conditon = {
		trangThaiDieuPhoiPhongTaiChinh: activeTab,
	};
	const filter = [
		{
			active: true,
			field: 'thongTinChuyenVienDuyet.ssoId',
			operator: EOperatorType.INCLUDE,
			values: [dataUser?.ssoId],
		},
	];

	useEffect(() => {
		getThongTinCaNhan();
	}, []);

	const getData = () =>
		recDotKeHoachNam?._id &&
		getModel(
			isTruongPhoPhong ? undefined : conditon,
			isTruongPhoPhong ? undefined : (filter as any),
			undefined,
			undefined,
			undefined,
			`dot/${recDotKeHoachNam?._id}/phong-tai-chinh`,
		);

	const onCell = (record: KeHoachNam.IKeHoachHoatDong) => ({
		onClick: () => {
			getByIdModel(record?._id, true)
				.then(() => {
					setEdit(false);
					setIsView(true);
					setVisibleForm(true);
				})
				.catch((err) => console.log(err));
		},
		style: { cursor: 'pointer' },
	});

	const handleExport = (rec: KeHoachNam.IKeHoachHoatDong) => {
		exportKeHoachHoatDong(rec?._id ?? '').then((res) => {
			fileDownload(res.data, intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hoatdong' }, { ten: rec?.ten }));
		});
	};

	const handleXuLyDuToan = (rec: KeHoachNam.IKeHoachHoatDong) => {
		xacNhanXuLyKHHĐModel(
			rec?._id ?? '',
			{ trangThaiDieuPhoiPhongTaiChinh: ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY },
			getData,
		)
			.then()
			.catch((err) => console.log(err));
	};

	const columns: IColumn<any>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mahoatdong' }),
			dataIndex: ['keHoachNam', 'maHoatDong'],
			width: 120,
			render: (val, rec) => rec?.keHoachNam?.maHoatDong,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdongkehoachnam' }),
			dataIndex: ['keHoachNam', 'noiDung'],
			width: 150,
			render: (val, rec) => <ExpandText>{rec.keHoachNam?.noiDung}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdongthucte' }),
			dataIndex: 'ten',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvi' }),
			dataIndex: 'donViDauMoi.maDonVi',
			width: 150,
			render: (val, rec) => rec?.donViDauMoi?.tenDonVi,
			filterType: 'customselect',
			filterCustomSelect: <SelectDonVi multiple />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canboxuly' }),
			dataIndex: 'thongTinChuyenVienDuyet.ssoId',
			align: 'center',
			width: 150,
			render: (val, rec) => rec?.thongTinChuyenVienDuyet?.hoTen,
			filterType: 'customselect',
			filterCustomSelect: <SelectAllNhanSu condition={{ maDonViChinh: '08' }} multiple />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigian' }),
			dataIndex: 'keHoachNamId',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				rec.keHoachNam?.tuThang && rec.keHoachNam?.denThang ? (
					<>
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thang' })} {rec.keHoachNam?.tuThang}-
						{rec.keHoachNam?.denThang}
					</>
				) : null,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.doituongchi' }),
			align: 'center',
			dataIndex: 'doiTuongChi',
			width: 120,
			render: (val, rec) => mapDoiTuongKinhPhi[val as EDoiTuongKinhPhi],
			filterType: 'select',
			filterData: Object.values(EDoiTuongKinhPhi).map((item) => ({
				label: mapDoiTuongKinhPhi[item],
				value: item,
			})),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaixuly' }),
			dataIndex: 'trangThaiDieuPhoiPhongTaiChinh',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag color={colorTrangThaiDieuPhoiPhongTaiChinh[val as ETrangThaiDieuPhoiPhongTaiChinh]}>
					{mapTrangThaiDieuPhoiPhongTaiChinh[val as ETrangThaiDieuPhoiPhongTaiChinh]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiDieuPhoiPhongTaiChinh).map((item) => ({
				label: mapTrangThaiDieuPhoiPhongTaiChinh[item],
				value: item,
			})),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaiduyet' }),
			dataIndex: 'phongTaiChinhDuyet',
			align: 'center',
			width: 140,
			render: (val, rec) => (
				<Tag color={colorTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}>
					{mapTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiKeHoachHoatDong).map((item) => ({
				label: mapTrangThaiKeHoachHoatDong[item],
				value: item,
			})),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record) => {
				const isChinhSua =
					record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.CHO_DUYET ||
					record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA;

				return (
					<Popover
						placement='left'
						content={
							<>
								{isTruongPhoPhong ? (
									<>
										<ButtonExtend
											tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.duyet' })}
											onClick={() => {
												setRecord(record);
												setVisibleDuyet(true);
												setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.DA_DUYET);
											}}
											disabled={record?.phongTaiChinhDuyet !== ETrangThaiKeHoachHoatDong.CHO_DUYET}
											type='link'
											icon={<CheckOutlined />}
											className='text-success'
										/>
										<ButtonExtend
											onClick={() => {
												setRecord(record);
												setVisibleDuyet(true);
												setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA);
											}}
											tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauchinhsua' })}
											disabled={!isChinhSua}
											type='link'
											danger
											icon={<RollbackOutlined />}
										/>
										<ButtonExtend
											disabled={record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.DA_DUYET}
											onClick={() => {
												setRecord(record);
												setVisibleGuiChuyenVien(true);
											}}
											tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.phancongxuly' })}
											type='link'
											icon={<SendOutlined />}
										/>
									</>
								) : (
									<Popconfirm
										onConfirm={() => handleXuLyDuToan(record)}
										title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xacnhanxulydutoan' })}
										placement='topRight'
									>
										<ButtonExtend
											disabled={
												record?.trangThaiDieuPhoiPhongTaiChinh === ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY ||
												record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.DA_DUYET
											}
											tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xacnhanxuly' })}
											type='link'
											className='text-success'
											icon={<CheckOutlined />}
										/>
									</Popconfirm>
								)}

								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.taixuong' })}
									type='link'
									onClick={() => handleExport(record)}
									icon={<DownloadOutlined />}
								/>

								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
									disabled={!isChinhSua}
									onClick={() => {
										getByIdModel(record?._id, true)
											.then(() => {
												setEdit(true);
												setIsView(false);
												setVisibleForm(true);
											})
											.catch((err) => console.log(err));
									}}
									type='link'
									icon={<EditOutlined />}
								/>

								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibo' })}
									onClick={() => {
										setRecord(record);
										setVisibleGhiChu(true);
									}}
									type='link'
									icon={<UnorderedListOutlined />}
									className='text-success'
								/>
								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.danhsachykien' })}
									onClick={() => {
										setRecord(record);
										setVisibleYKien(true);
									}}
									type='link'
									icon={
										<div
											style={{
												position: 'relative',
												display: 'inline-block',
												top: -3,
											}}
										>
											<MessageOutlined />
											{record?.thongTinYKienYeuCauChinhSua?.filter(
												(item: any) =>
													item.keHoachHoatDongId === record?._id && item.loaiPhongBan === ELoaiPhongBan.PHONG_TAI_CHINH,
											).length ? (
												<div
													style={{
														fontSize: 12,
														position: 'absolute',
														top: -8,
														right: -11,
														backgroundColor: '#ff4d4f',
														color: 'white',
														borderRadius: 10,
														textAlign: 'center',
														minWidth: 17,
														height: 18,
														fontWeight: 400,
													}}
												>
													{
														record?.thongTinYKienYeuCauChinhSua?.filter(
															(item: any) =>
																item.keHoachHoatDongId === record?._id &&
																item.loaiPhongBan === ELoaiPhongBan.PHONG_TAI_CHINH,
														).length
													}
												</div>
											) : null}
										</div>
									}
								/>
							</>
						}
					>
						<ButtonExtend type='link' icon={<MenuOutlined />} />
					</Popover>
				);
			},
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ idDotXayDungKeHoachNam: recDotKeHoachNam?._id }}
				dependencies={[page, limit, recDotKeHoachNam?._id, dataUser?.ssoId, activeTab]}
				Form={CardFormKeHoachHoatDong}
				formProps={{ getData }}
				widthDrawer={1200}
				buttons={{ create: false }}
				modelName='kehoachnam.kehoachhoatdong'
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.title' })}
			>
				<>
					<Space wrap style={{ marginBottom: 12 }}>
						<SelectDotKeHoachNam
							isSetRecord
							style={{ width: 250 }}
							value={recDotKeHoachNam?._id}
							onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
						/>
					</Space>

					{isTruongPhoPhong ? (
						<StatKeHoachHoatDong />
					) : (
						<Tabs onChange={(val) => setActiveTab(val as ETrangThaiDieuPhoiPhongTaiChinh)}>
							{Object.values(ETrangThaiDieuPhoiPhongTaiChinh)?.map((val) => (
								<Tabs.TabPane
									tab={mapTrangThaiDieuPhoiPhongTaiChinh[val as ETrangThaiDieuPhoiPhongTaiChinh]}
									key={val}
								/>
							))}
						</Tabs>
					)}
				</>
			</TableBase>
			<ConfirmDuyetKeHoachHoatDong
				visibleForm={visibleDuyet}
				setVisibleForm={setVisibleDuyet}
				trangThai={trangThaiDuyet}
				onOk={() => {
					getData();
					thongKeTrangThaiKinhPhiModel(recDotKeHoachNam?._id ?? '');
				}}
			/>

			<ModalYKienHeHoachHoatDong visibleForm={visibleYKien} setVisibleForm={setVisibleYKien} />

			<Modal
				open={visibleGhiChu}
				onCancel={() => setVisibleGhiChu(false)}
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibo' })}
				footer={null}
				width={1000}
				destroyOnClose
			>
				<YKienNoiBoDuToanPage />
			</Modal>
			<ModalGuiChuyenVien
				onOk={() => {
					getData();
					thongKeTrangThaiKinhPhiModel(recDotKeHoachNam?._id ?? '');
				}}
			/>
		</>
	);
};

export default KeHoachHoatDongPage;
