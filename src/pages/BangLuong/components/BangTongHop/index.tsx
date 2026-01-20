import ExpandText from '@/components/ExpandText';
import FormWaiting from '@/components/Loading/FormWaiting';
import MyDatePicker from '@/components/MyDatePicker';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { IColumn } from '@/components/Table/typing';
import FormLuongNgoaiGio from '@/pages/BangLuong/components/BangTongHop/components/FormLuongNgoaiGio';
import FormLuongTheoNgach from '@/pages/BangLuong/components/BangTongHop/components/FormLuongTheoNgach';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { ETrangThaiDuyetLuong, ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import {
	exportBangLamThemGio,
	exportBangLuong,
	exportBangLuongMau07,
	exportBangLuongMauNganHang,
	exportBangLuongNgachBac,
	handleInitData,
} from '@/services/ToChucNhanSu/BangLuong/bangluong';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import {
	CheckOutlined,
	CloseOutlined,
	EditOutlined,
	ExportOutlined,
	EyeOutlined,
	PlayCircleOutlined,
} from '@ant-design/icons';
import { Button, Dropdown, Form, Input, Menu, message, Modal, Popconfirm, Select, Space, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { history, useIntl, useModel, useSearchParams } from 'umi';
import FormBangLuong from './components/FormBangLuong';

interface IProps {
	idDonVi?: string;
	typeView: ETypeView;
	dataBangLuong?: BangLuong.IThongTinBangLuong;
	hideSelectTime?: boolean;
	dataThangProps?: number;
	dataNamProps?: number;
	notHasInit?: boolean;
}
const BangTongHop = (props: IProps) => {
	const [searchParams] = useSearchParams();
	const intl = useIntl();

	const { idDonVi, typeView, dataBangLuong, hideSelectTime, notHasInit } = props;
	const { getModel, handleView, handleEdit, page, limit, condition, handleDuyetBangLuongDotMot } =
		useModel('tochucnhansu.bangluong');

	const [visibleFormYeuCau, setVisibleFormYeuCau] = useState<boolean>(false);

	// const [dataThang, setDataThang] = useState<number>(dayjs().month());
	// const [dataNam, setDataNam] = useState<number>(dayjs().year());

	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	const trangThaiBangLuong =
		dataBangLuong?.duyetLanMot?.find((item) => item?.buoc === dataBangLuong?.buocHienTai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const getData = () => {
		if (thang && nam) {
			// @ts-ignore
			getModel({ idDonVi: idDonVi, thang: +thang, nam: +nam });
		}
		// getModel();
	};

	const handleInitDataPage = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangkhoitao' }));
			const res = await handleInitData(thang, nam, { idDonVi: idDonVi });
			if (res) {
				message.success(intl.formatMessage({ id: 'thongtinchi.bangluong.khoitaothanhcong' }));
				getData();
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuong = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangxuatbangluong' }));
			// @ts-ignore
			const res = await exportBangLuong(idDonVi, thang, nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-09-${+thang}-${+nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuongMauNganHang = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangxuatbangluong' }));
			// @ts-ignore
			const res = await exportBangLuongMauNganHang(idDonVi, thang, nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-ngan-hang-${+thang}-${+nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuongMau07 = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangxuatbangluong' }));
			// @ts-ignore
			const res = await exportBangLuongMau07(idDonVi, thang, nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-07-${+thang}-${+nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuongLamNgoaiGio = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangxuatbanglamthem' }));
			// @ts-ignore
			const res = await exportBangLamThemGio(idDonVi, +thang, +nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-ngoai-gio-${+thang}-${+nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuongNgachBac = async () => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.dangxuatbangluongngachbac' }));

			const res = await exportBangLuongNgachBac(
				idDonVi,
				// @ts-ignore
				+thang,
				// @ts-ignore
				+nam,
			);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-luong-theo-ngach-${+thang}-${+nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	useEffect(() => {
		if (!hideSelectTime) {
			history.push(`${history?.location?.pathname}?thang=${dayjs().month() + 1}&nam=${dayjs().year()}`);
		}
	}, [hideSelectTime]);

	const onCell = (rec: BangLuong.Record) => ({
		onClick: () => {
			// setRecordChamCong(rec);
			// setVisibleModalChamCong(true);
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<BangLuong.Record>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' }),
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' }),
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' }),
			dataIndex: 'idDonVi',
			width: 220,
			filterType: 'customselect',
			onCell,
			filterCustomSelect: <SelectDonVi selectId multiple />,
			render: (val, recordVal) => recordVal?.tenDonVi,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'tongThuNhap',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',
			hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongkhautru' }),
			dataIndex: 'tienKhauTru',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.sotienthucnhan' }),
			dataIndex: 'thucLinh',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tienluongthang' }),
			dataIndex: 'luongBaseThang',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		// {
		// 	title: 'Số tiền thực được thanh toán',
		// 	dataIndex: 'luongSauOt',
		// 	width: 150,
		// 	align: 'right',
		// 	hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
		// 	onCell,
		// 	render: (val) => `${inputFormat(val ?? 0)} VND`,
		// },

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'tongSo',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.luongcoban' }),
			dataIndex: 'thucLinh',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.luonglamthemgio' }),
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tienphucapvatrocapkhac' }),
			dataIndex: 'tienPhuCapKhac',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tientruylinh' }),
			dataIndex: 'truyLinh',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 150,
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: BangLuong.Record) => (
				<>
					{[ETypeView.BANG_LUONG, ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO].includes(typeView) ? (
						<>
							<Tooltip title={intl.formatMessage({ id: 'global.button.xemchitiet' })}>
								<Button
									onClick={() => {
										handleView(record);
									}}
									type='link'
									icon={<EyeOutlined />}
								/>
							</Tooltip>
							<Tooltip
								title={
									!dataBangLuong?.quyenSua ||
									![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
										trangThaiBangLuong as ETrangThaiDuyetLuong,
									)
										? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
										: intl.formatMessage({ id: 'global.button.chinhsua' })
								}
							>
								<Button
									disabled={
										!dataBangLuong?.quyenSua ||
										![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
											trangThaiBangLuong as ETrangThaiDuyetLuong,
										)
									}
									onClick={() => {
										// setRecordChamCong(record);
										// setVisibleModalChamCong(true);
										handleEdit(record);
									}}
									type='link'
									icon={<EditOutlined />}
								/>
							</Tooltip>
						</>
					) : (
						<>
							<Tooltip title={intl.formatMessage({ id: 'global.button.xemchitiet' })}>
								<Button
									onClick={() => {
										handleView(record);
									}}
									type='link'
									icon={<EyeOutlined />}
								/>
							</Tooltip>
							<Tooltip
								title={
									!dataBangLuong?.quyenSua ||
									![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
										trangThaiBangLuong as ETrangThaiDuyetLuong,
									)
										? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
										: intl.formatMessage({ id: 'global.button.chinhsua' })
								}
							>
								<Button
									disabled={
										!dataBangLuong?.quyenSua ||
										![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
											trangThaiBangLuong as ETrangThaiDuyetLuong,
										)
									}
									onClick={() => {
										// setRecordChamCong(record);
										// setVisibleModalChamCong(true);
										handleEdit(record);
									}}
									type='link'
									icon={<EditOutlined />}
								/>
							</Tooltip>
						</>
					)}
				</>
			),
		},
	];

	const FormTable =
		typeView === ETypeView.LUONG_NGACH_BAC_PHU_CAP
			? FormLuongTheoNgach
			: typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO
				? FormLuongNgoaiGio
				: FormBangLuong;

	return (
		<>
			<TableBase
				hideCard={true}
				getData={getData}
				modelName={'tochucnhansu.bangluong'}
				columns={columns}
				buttons={{ create: false, export: false }}
				Form={FormTable}
				dependencies={[page, limit, condition, thang, nam]}
				widthDrawer={800}
				formProps={{ idDonVi: idDonVi, dataThang: thang, dataNam: nam }}
				otherButtons={[
					<>
						{typeView === ETypeView.BANG_LUONG && (
							<>
								<Dropdown
									overlay={
										<Menu
											items={[
												{
													label: intl.formatMessage({ id: 'thongtinchi.bangluong.mau09' }),
													key: '1',
													icon: <ExportOutlined />,
													onClick: () => {
														handleExportBangLuong();
													},
												},
												{
													label: intl.formatMessage({ id: 'thongtinchi.bangluong.mau07' }),
													key: '2',
													icon: <ExportOutlined />,
													onClick: () => {
														handleExportBangLuongMau07();
													},
												},
												{
													label: intl.formatMessage({ id: 'thongtinchi.bangluong.maunganhang' }),
													key: '3',
													icon: <ExportOutlined />,
													onClick: () => {
														handleExportBangLuongMauNganHang();
													},
												},
											]}
										/>
									}
								>
									<ButtonExtend
										icon={<ExportOutlined />}
										// onClick={() => {
										//   handleExportBangLuong();
										// }}
									>
										{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
									</ButtonExtend>
								</Dropdown>

								{dataBangLuong?.quyenThaoTac && (
									<>
										{dataBangLuong?.buocHienTai > 1 ? (
											<>
												<>
													<Popconfirm
														title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhanduyet' })}
														disabled={
															![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																trangThaiBangLuong as ETrangThaiDuyetLuong,
															)
														}
														onConfirm={() => {
															handleDuyetBangLuongDotMot(
																+(props?.dataBangLuong?.thang ?? 0),
																+(props?.dataBangLuong?.nam ?? 0),
																{ trangThaiDuyet: ETrangThaiDuyetLuong.DUYET },
															);
														}}
													>
														<Tooltip
															title={
																![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																	trangThaiBangLuong as ETrangThaiDuyetLuong,
																)
																	? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
																	: intl.formatMessage({ id: 'thongtinchi.bangluong.duyetbangluong' })
															}
														>
															<Button
																disabled={
																	![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																		trangThaiBangLuong as ETrangThaiDuyetLuong,
																	)
																}
																type={'primary'}
																icon={<CheckOutlined />}
															>
																{intl.formatMessage({ id: 'thongtinchi.bangluong.duyet' })}
															</Button>
														</Tooltip>
													</Popconfirm>
													{/*<Popconfirm*/}
													{/*	disabled={*/}
													{/*		![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(*/}
													{/*			trangThaiBangLuong as ETrangThaiDuyetLuong,*/}
													{/*		)*/}
													{/*	}*/}
													{/*	title={`Bạn có chắc chắn muốn yêu cầu chỉnh sửa lại bảng lương ?`}*/}
													{/*	onConfirm={() => {*/}
													{/*		setVisibleFormYeuCau(true);*/}
													{/*	}}*/}
													{/*>*/}
													<Tooltip
														title={
															![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																trangThaiBangLuong as ETrangThaiDuyetLuong,
															)
																? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
																: intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })
														}
													>
														<Button
															onClick={() => setVisibleFormYeuCau(true)}
															disabled={
																![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																	trangThaiBangLuong as ETrangThaiDuyetLuong,
																)
															}
															icon={<CloseOutlined />}
														>
															{intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })}
														</Button>
													</Tooltip>
													{/*</Popconfirm>*/}
												</>
											</>
										) : (
											<>
												<>
													<Popconfirm
														title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhangui' })}
														disabled={
															![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																trangThaiBangLuong as ETrangThaiDuyetLuong,
															)
														}
														onConfirm={() => {
															handleDuyetBangLuongDotMot(
																+(props?.dataBangLuong?.thang ?? 0),
																+(props?.dataBangLuong?.nam ?? 0),
																{ trangThaiDuyet: ETrangThaiDuyetLuong.DUYET },
															);
														}}
													>
														<Tooltip
															title={
																![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																	trangThaiBangLuong as ETrangThaiDuyetLuong,
																)
																	? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
																	: intl.formatMessage({ id: 'thongtinchi.bangluong.duyetbangluong' })
															}
														>
															<Button
																disabled={
																	![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
																		trangThaiBangLuong as ETrangThaiDuyetLuong,
																	)
																}
																type={'primary'}
																icon={<CheckOutlined />}
															>
																{intl.formatMessage({ id: 'thongtinchi.bangluong.tonghopvaxinxetduyet' })}
															</Button>
														</Tooltip>
													</Popconfirm>
												</>
											</>
										)}
									</>
								)}
							</>
						)}

						{typeView === ETypeView.LUONG_NGACH_BAC_PHU_CAP && (
							<>
								<ButtonExtend
									icon={<ExportOutlined />}
									onClick={() => {
										handleExportBangLuongNgachBac();
									}}
								>
									{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
								</ButtonExtend>
							</>
						)}

						{typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO && (
							<>
								<ButtonExtend
									icon={<ExportOutlined />}
									onClick={() => {
										handleExportBangLuongLamNgoaiGio();
									}}
								>
									{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
								</ButtonExtend>
							</>
						)}

						{!hideSelectTime && (
							<Space>
								<Select
									style={{ width: 120 }}
									//@ts-ignore
									value={+thang}
									onChange={(value) => {
										history.push(`${history?.location?.pathname}?thang=${value}&nam=${nam}`);
									}}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.chonthang' })}
									options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
										value: val,
										label: intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val }),
									}))}
								/>
								<MyDatePicker
									style={{ width: 120 }}
									//@ts-ignore
									value={dayjs().set({ year: +nam })}
									pickerStyle={'year'}
									format={'YYYY'}
									onChange={(val) => {
										const year = dayjs(val).year();
										history.push(`${history?.location?.pathname}?thang=${thang}&nam=${year}`);
									}}
								/>
							</Space>
						)}
						{!notHasInit && (
							<>
								<Popconfirm
									title={intl.formatMessage({ id: 'thongtinchi.bangluong.hoitruockhikhoitao' })}
									disabled={
										!dataBangLuong?.quyenSua ||
										![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
											trangThaiBangLuong as ETrangThaiDuyetLuong,
										)
									}
									onConfirm={() => {
										handleInitDataPage();
									}}
								>
									<ButtonExtend
										disabled={
											!dataBangLuong?.quyenSua ||
											![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
												trangThaiBangLuong as ETrangThaiDuyetLuong,
											)
										}
										className={'btn-success'}
										icon={<PlayCircleOutlined />}
										tooltip={
											!dataBangLuong?.quyenThaoTac ||
											![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
												trangThaiBangLuong as ETrangThaiDuyetLuong,
											)
												? intl.formatMessage({ id: 'thongtinchi.bangluong.daduyethoackhongcoquyen' })
												: intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })
										}
									>
										{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
									</ButtonExtend>
								</Popconfirm>
							</>
						)}
					</>,
				]}
			></TableBase>

			<Modal
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })}
				open={visibleFormYeuCau}
				onCancel={() => setVisibleFormYeuCau(false)}
				footer={null}
			>
				<Form
					layout={'vertical'}
					onFinish={(val) => {
						handleDuyetBangLuongDotMot(+(props?.dataBangLuong?.thang ?? 0), +(props?.dataBangLuong?.nam ?? 0), {
							trangThaiDuyet: ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
							ghiChu: val?.ghiChu,
						}).then(() => {
							setVisibleFormYeuCau(false);
						});
					}}
				>
					<Form.Item
						name={'ghiChu'}
						label={intl.formatMessage({ id: 'thongtinchi.bangluong.lydo' })}
						rules={[...rules?.required]}
					>
						<Input.TextArea placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.nhaplydo' })} />
					</Form.Item>
					<div style={{ textAlign: 'center', marginTop: 24 }}>
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.luu' })}
						</Button>
						<Button
							onClick={() => {
								setVisibleFormYeuCau(false);
							}}
						>
							{intl.formatMessage({ id: 'global.button.dong' })}
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};
export default BangTongHop;
