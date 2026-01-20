import ExpandText from '@/components/ExpandText';
import FormWaiting from '@/components/Loading/FormWaiting';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import FormQuyetToan from '@/pages/BangLuong/QuyetToan/components/FormQuyetToan';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { handleDownloadMau, handleInitData } from '@/services/ToChucNhanSu/BangLuong/QuyetToan';
import type { QuyetToan } from '@/services/ToChucNhanSu/BangLuong/QuyetToan/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { useIntl, useModel, useSearchParams } from 'umi';

import dayjs from '@/utils/dayjs';
import { CheckOutlined, CloseOutlined, EditOutlined, ExportOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Button, Dropdown, Form, Input, InputNumber, Menu, message, Modal, Popconfirm, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';

const DanhSachQuyetToan = () => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	const {
		getModel,
		handleEdit,
		handleView,
		handleDuyetBangQuyetToan,
		handleGetQuyTrinh,
		dataTrangThai,
		page,
		limit,
		condition,
	} = useModel('tochucnhansu.phucaptangthem.quyettoan');
	const [visibleFormYeuCau, setVisbleFormYeuCau] = useState<boolean>(false);
	const trangThaiBangLuong =
		dataTrangThai?.duyetTruyLinh?.find((item) => item?.buoc === dataTrangThai?.buocHienTai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const nam = Number(searchParams.get('nam'));
	const [visibleInit, setVisibleInit] = useState<boolean>(false);

	const getData = () => {
		getModel({ nam: +(nam ?? dayjs().year()) });
	};

	const onCell = (rec: QuyetToan.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<QuyetToan.IRecord>[] = [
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
			dataIndex: 'tongTien',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.sotiendahuong' }),
			dataIndex: 'soDaHuong',
			width: 150,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' }),
			dataIndex: 'thuNhapKhac',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.sotienconlai' }),
			dataIndex: 'conLai',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 150,
			align: 'left',
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={
							!dataTrangThai?.quyenSuaTruyLinh ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
						}
						tooltip={
							!dataTrangThai?.quyenSuaTruyLinh ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
								? intl.formatMessage({ id: 'thongtinchi.bangluong.bangquyetToan.daduyethoackhongcoquyen' })
								: intl.formatMessage({ id: 'global.button.chinhsua' })
						}
						onClick={() => {
							handleEdit(rec);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
				</>
			),
		},
	];

	const handleInitDataQuyetToan = async (mucChi: number) => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuly' }));
			const res = await handleInitData(nam, mucChi);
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

	const handleDownloadMauModel = async (url: any, type?: '09' | 'nh' | 'coBan') => {
		try {
			FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuly' }));
			const res = await handleDownloadMau(url, { condition: { nam: +(nam ?? dayjs().year()) } });
			const namValue = nam ?? dayjs().year();
			if (res) {
				fileDownload(
					res?.data,
					type === '09'
						? intl.formatMessage({ id: 'thongtinchi.bangluong.mau09quyetToan' }, { nam: namValue })
						: type === 'coBan'
							? intl.formatMessage({ id: 'thongtinchi.bangluong.maucobanquyetToan' }, { nam: namValue })
							: intl.formatMessage({ id: 'thongtinchi.bangluong.maunganhangquyetToan' }, { nam: namValue }),
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	useEffect(() => {
		if (nam) {
			//@ts-ignore
			handleGetQuyTrinh(nam);
		}
	}, [nam]);

	return (
		<>
			<div style={{ marginBottom: 24 }}>
				<ViewQuyTrinh dataQuyTrinh={dataTrangThai?.duyetTruyLinh} currentStep={dataTrangThai?.buocHienTai} />
			</div>
			<TableBase
				hideCard
				getData={getData}
				params={{ nam: +(nam ?? dayjs().year()) }}
				dependencies={[nam, page, limit, condition]}
				modelName={'tochucnhansu.phucaptangthem.quyettoan'}
				columns={columns}
				buttons={{ create: false, import: true }}
				Form={FormQuyetToan as any}
				widthDrawer={700}
				formProps={{ getData: getData }}
				otherButtons={[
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
												handleDownloadMauModel('truy-linh-09', '09');
											},
										},
										{
											label: intl.formatMessage({ id: 'thongtinchi.bangluong.maucoban' }),
											key: '2',
											icon: <ExportOutlined />,
											onClick: () => {
												handleDownloadMauModel('mau-truy-linh-co-ban', 'coBan');
											},
										},
										// {
										//   label: 'Mẫu 07 (Mẫu 2)',
										//   key: '3',
										//   icon: <ExportOutlined />,
										//   onClick: () => {},
										// },
										{
											label: intl.formatMessage({ id: 'thongtinchi.bangluong.maunganhang' }),
											key: '4',
											icon: <ExportOutlined />,
											onClick: () => {
												handleDownloadMauModel('mau-ngan-hang-truy-linh', 'nh');
											},
										},
									]}
								/>
							}
						>
							<ButtonExtend icon={<ExportOutlined />}>
								{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
							</ButtonExtend>
						</Dropdown>

						<ButtonExtend
							disabled={
								!dataTrangThai?.quyenSuaTruyLinh ||
								![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
									trangThaiBangLuong as ETrangThaiDuyetLuong,
								)
							}
							onClick={() => {
								setVisibleInit(true);
							}}
							className={'btn-success'}
							icon={<PlayCircleOutlined />}
						>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
						</ButtonExtend>

						{dataTrangThai?.quyenThaoTacTruyLinh && (
							<>
								{dataTrangThai?.buocHienTai > 1 ? (
									<>
										<Popconfirm
											title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhanduyetbangquyettoan' })}
											disabled={
												![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											onConfirm={() => {
												handleDuyetBangQuyetToan(+(dataTrangThai?.nam ?? 0), {
													trangThaiDuyet: ETrangThaiDuyetLuong.DUYET,
												});
											}}
										>
											<Tooltip
												title={
													![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
														trangThaiBangLuong as ETrangThaiDuyetLuong,
													)
														? intl.formatMessage({ id: 'thongtinchi.bangluong.bangquyetToan.daduyethoackhongcoquyen' })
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
										{/*	title={`Bạn có chắc chắn muốn yêu cầu chỉnh sửa lại bảng thanh toán lương tăng thêm ?`}*/}
										{/*	onConfirm={() => {*/}
										{/*		setVisbleFormYeuCau(true);*/}
										{/*	}}*/}
										{/*>*/}
										<Tooltip
											title={
												![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
													? intl.formatMessage({ id: 'thongtinchi.bangluong.bangquyetToan.daduyethoackhongcoquyen' })
													: intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })
											}
										>
											<Button
												onClick={() => {
													setVisbleFormYeuCau(true);
												}}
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
								) : (
									<>
										<Popconfirm
											title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhanguiduyetbangquyetToantangthem' })}
											disabled={
												![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											onConfirm={() => {
												handleDuyetBangQuyetToan(+(dataTrangThai?.nam ?? 0), {
													trangThaiDuyet: ETrangThaiDuyetLuong.DUYET,
												});
											}}
										>
											<Tooltip
												title={
													![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
														trangThaiBangLuong as ETrangThaiDuyetLuong,
													)
														? intl.formatMessage({ id: 'thongtinchi.bangluong.bangquyetToan.daduyethoackhongcoquyen' })
														: intl.formatMessage({ id: 'thongtinchi.bangluong.guibangquyetToan' })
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
								)}
							</>
						)}
					</>,
				]}
			/>
			<Modal
				destroyOnClose
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.nhapmucchi' })}
				open={visibleInit}
				onCancel={() => setVisibleInit(false)}
				footer={null}
			>
				<Form
					layout={'vertical'}
					onFinish={(val: any) => {
						handleInitDataQuyetToan(val?.mucChi);
						setVisibleInit(false);
					}}
				>
					<Form.Item
						name={'mucChi'}
						label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
						/>
					</Form.Item>
					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
						</Button>
						<Button onClick={() => setVisibleInit(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
					</div>
				</Form>
			</Modal>
			<Modal
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })}
				open={visibleFormYeuCau}
				onCancel={() => setVisbleFormYeuCau(false)}
				footer={null}
				destroyOnClose
			>
				<Form
					layout={'vertical'}
					onFinish={(val) => {
						handleDuyetBangQuyetToan(+(dataTrangThai?.nam ?? 0), {
							trangThaiDuyet: ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
							ghiChu: val?.ghiChu,
						}).then(() => {
							setVisbleFormYeuCau(false);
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
								setVisbleFormYeuCau(false);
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
export default DanhSachQuyetToan;
