import TableBase from '@/components/Table';
import { Button, Dropdown, Form, Input, Menu, message, Modal, Popconfirm, Select, Space, Tooltip } from 'antd';
import {
	CheckOutlined,
	CloseOutlined,
	EditOutlined,
	ExportOutlined,
	EyeOutlined,
	PlayCircleOutlined,
} from '@ant-design/icons';
import { IColumn } from '@/components/Table/typing';
import { useModel } from '@@/plugin-model/useModel';
import { inputFormat } from '@/utils/utils';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { ETrangThaiDuyetLuong, ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import ExpandText from '@/components/ExpandText';
import FormLuongTheoNgach from '@/pages/BangLuong/components/BangTongHop/components/FormLuongTheoNgach';
import FormLuongNgoaiGio from '@/pages/BangLuong/components/BangTongHop/components/FormLuongNgoaiGio';
import FormBangLuong from './components/FormBangLuong';
import rules from '@/utils/rules';
import ButtonExtend from '@/components/Table/ButtonExtend';
import {
	exportBangLamThemGio,
	exportBangLuong,
	exportBangLuongMau07,
	exportBangLuongMauNganHang,
	exportBangLuongNgachBac,
	handleInitData,
} from '@/services/ToChucNhanSu/BangLuong/bangluong';
import fileDownload from 'js-file-download';
import FormWaiting from '@/components/Loading/FormWaiting';
import { useEffect, useState } from 'react';
import moment from 'moment';
import MyDatePicker from '@/components/MyDatePicker';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { history } from 'umi';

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
	const { idDonVi, typeView, dataBangLuong, hideSelectTime, notHasInit } = props;
	const { getModel, handleView, handleEdit, page, limit, condition, handleDuyetBangLuongDotMot } =
		useModel('tochucnhansu.bangluong');

	const [visibleFormYeuCau, setVisibleFormYeuCau] = useState<boolean>(false);

	// const [dataThang, setDataThang] = useState<number>(moment().month());
	// const [dataNam, setDataNam] = useState<number>(moment().year());
	const query = history?.location?.query;

	const trangThaiBangLuong =
		dataBangLuong?.duyetLanMot?.find((item) => item?.buoc === dataBangLuong?.buocHienTai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const getData = () => {
		if (query?.thang && query?.nam) {
			// @ts-ignore
			getModel({ idDonVi: idDonVi, thang: +query?.thang, nam: +query?.nam });
		}
		// getModel();
	};

	const handleInitDataPage = async () => {
		try {
			FormWaiting('Đang khởi tạo bảng lương');
			const res = await handleInitData(query?.thang, query?.nam, { idDonVi: idDonVi });
			if (res) {
				message.success('Khởi tạo thành công');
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
			FormWaiting('Hệ thống đang xuất bảng lương');
			// @ts-ignore
			const res = await exportBangLuong(idDonVi, query?.thang, query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-09-${+query?.thang}-${+query?.nam}.xlsx`,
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
			FormWaiting('Hệ thống đang xuất bảng lương');
			// @ts-ignore
			const res = await exportBangLuongMauNganHang(idDonVi, query?.thang, query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-ngan-hang-${+query?.thang}-${+query?.nam}.xlsx`,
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
			FormWaiting('Hệ thống đang xuất bảng lương');
			// @ts-ignore
			const res = await exportBangLuongMau07(idDonVi, query?.thang, query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-07-${+query?.thang}-${+query?.nam}.xlsx`,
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
			FormWaiting('Hệ thống đang xuất bảng thanh toán tiền làm ngoài giờ');
			// @ts-ignore
			const res = await exportBangLamThemGio(idDonVi, +query?.thang, +query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-ngoai-gio-${+query?.thang}-${+query?.nam}.xlsx`,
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
			FormWaiting('Hệ thống đang xuất bảng thanh toán tiền lương theo ngạch');

			const res = await exportBangLuongNgachBac(
				idDonVi,
				// @ts-ignore
				+query?.thang,
				// @ts-ignore
				+query?.nam,
			);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-luong-theo-ngach-${+query?.thang}-${+query?.nam}.xlsx`,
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
			history.push(`${history?.location?.pathname}?thang=${moment().month() + 1}&nam=${moment().year()}`);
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
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			dataIndex: 'idDonVi',
			width: 220,
			filterType: 'customselect',
			onCell,
			filterCustomSelect: <SelectDonVi selectId multiple />,
			render: (val, recordVal) => recordVal?.tenDonVi,
		},

		{
			title: 'Tổng tiền',
			dataIndex: 'tongThuNhap',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',
			hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng khấu trừ',
			dataIndex: 'tienKhauTru',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Số tiền thực nhận được thanh toán',
			dataIndex: 'thucLinh',
			width: 150,
			align: 'right',
			sortable: true,
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: 'Tiền lương tháng',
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
			title: 'Tổng tiền',
			dataIndex: 'tongSo',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Lương cơ bản',
			dataIndex: 'thucLinh',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Lương làm thêm giờ',
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tiền phụ cấp và trợ cấp khác',
			dataIndex: 'tienPhuCapKhac',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tiền truy lĩnh',
			dataIndex: 'truyLinh',
			sortable: true,
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},

		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: BangLuong.Record) => (
				<>
					{[ETypeView.BANG_LUONG, ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO].includes(typeView) ? (
						<>
							<Tooltip title='Xem chi tiết'>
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
										? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
										: 'Chỉnh sửa'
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
							<Tooltip title='Xem chi tiết'>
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
										? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
										: 'Chỉnh sửa'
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
				dependencies={[page, limit, condition, query]}
				widthDrawer={800}
				formProps={{ idDonVi: idDonVi, dataThang: query?.thang, dataNam: query?.nam }}
				otherButtons={[
					<>
						{typeView === ETypeView.BANG_LUONG && (
							<>
								<Dropdown
									overlay={
										<Menu
											items={[
												{
													label: 'Mẫu 09',
													key: '1',
													icon: <ExportOutlined />,
													onClick: () => {
														handleExportBangLuong();
													},
												},
												{
													label: 'Mẫu 07',
													key: '2',
													icon: <ExportOutlined />,
													onClick: () => {
														handleExportBangLuongMau07();
													},
												},
												{
													label: 'Mẫu ngân hàng',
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
										Xuất dữ liệu
									</ButtonExtend>
								</Dropdown>

								{dataBangLuong?.quyenThaoTac && (
									<>
										{dataBangLuong?.buocHienTai > 1 ? (
											<>
												<>
													<Popconfirm
														title={`Bạn có chắc chắn muốn duyệt bảng lương ?`}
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
																	? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
																	: 'Duyệt bảng lương'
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
																Duyệt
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
																? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
																: 'Yêu cầu chỉnh sửa'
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
															Yêu cầu chỉnh sửa
														</Button>
													</Tooltip>
													{/*</Popconfirm>*/}
												</>
											</>
										) : (
											<>
												<>
													<Popconfirm
														title={`Bạn có chắc chắn muốn gửi duyệt bảng lương ?`}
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
																	? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
																	: 'Duyệt bảng lương'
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
																Tổng hợp và xin xét duyệt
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
									Xuất dữ liệu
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
									Xuất dữ liệu
								</ButtonExtend>
							</>
						)}

						{!hideSelectTime && (
							<Space>
								<Select
									style={{ width: 120 }}
									//@ts-ignore
									value={+query?.thang}
									onChange={(value) => {
										history.push(`${history?.location?.pathname}?thang=${value}&nam=${query?.nam}`);
									}}
									placeholder={'Chọn tháng'}
									options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
										value: val,
										label: `Tháng ${val}`,
									}))}
								/>
								<MyDatePicker
									style={{ width: 120 }}
									//@ts-ignore
									value={moment().set({ year: +query?.nam })}
									pickerStyle={'year'}
									format={'YYYY'}
									onChange={(val) => {
										const year = moment(val).year();
										history.push(`${history?.location?.pathname}?thang=${query?.thang}&nam=${year}`);
									}}
								/>
							</Space>
						)}
						{!notHasInit && (
							<>
								<Popconfirm
									title={'Trong quá trình khởi tạo có thể dữ liệu đã khởi tạo trước bị xoá, bạn muốn khởi tạo lại?'}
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
												? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
												: 'Khởi tạo'
										}
									>
										Khởi tạo
									</ButtonExtend>
								</Popconfirm>
							</>
						)}
					</>,
				]}
			></TableBase>

			<Modal
				title={'Yêu cầu chỉnh sửa'}
				visible={visibleFormYeuCau}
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
					<Form.Item name={'ghiChu'} label={'Lý do'} rules={[...rules?.required]}>
						<Input.TextArea placeholder={'Nhập lý do'} />
					</Form.Item>
					<div style={{ textAlign: 'center', marginTop: 24 }}>
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							Lưu
						</Button>
						<Button
							onClick={() => {
								setVisibleFormYeuCau(false);
							}}
						>
							Đóng
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};
export default BangTongHop;
