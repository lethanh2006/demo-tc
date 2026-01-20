import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExport from '@/components/Table/Export';
import ModalImport from '@/components/Table/Import';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import FormThemMoi from '@/pages/BangLuong/PhaseSecond/components/FormThemMoi';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import {
	CheckOutlined,
	CloseOutlined,
	EditOutlined,
	ExportOutlined,
	FilterOutlined,
	ImportOutlined,
} from '@ant-design/icons';
import { Button, Dropdown, Form, Input, Menu, Modal, Popconfirm, Space, Tooltip } from 'antd';
import { isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel, useSearchParams } from 'umi';

const BangLuongP2 = (props: { idDonVi?: string }) => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	const { dataBangLuong, handleDuyetBangLuongDotHai } = useModel('tochucnhansu.bangluong');
	const {
		page,
		limit,
		condition,
		handleExportMauNganHangModel,
		handleView,
		getAllModel,
		danhSach,
		loading,
		visibleForm,
		setVisibleForm,
		handleEdit,
	} = useModel('tochucnhansu.bangluongphasesecond');
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleImport, setVisibleImport] = useState(false);
	const [visibleFormYeuCau, setVisbleFormYeuCau] = useState<boolean>(false);

	const trangThaiBangLuong =
		dataBangLuong?.duyetLanHai?.find((item) => item?.buoc === dataBangLuong?.buocHienTaiDotHai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const getData = () => {
		// getModel({ thang: dataThang, nam: dataNam, idDonVi: props?.idDonVi??'' });
		//@ts-ignore
		getAllModel(undefined, undefined, {
			//@ts-ignore
			thang: +thang,
			//@ts-ignore
			nam: +nam,
			idDonVi: props?.idDonVi,
		});
	};

	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	const onCell = (record: BangLuongPhaseSecond.IRecord) => ({
		onClick: () => {
			handleView(record);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<BangLuongPhaseSecond.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' }),
			dataIndex: 'maCanBo',
			width: 120,
			onCell,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' }),
			dataIndex: 'hoTen',
			width: 150,
			onCell,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' }),
			dataIndex: 'idDonVi',
			width: 220,
			onCell,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectDonVi selectId multiple />,
			filterType: 'select',
			filterDropdown({ confirm, setSelectedKeys, selectedKeys }) {
				return (
					<div className='column-search-box' onKeyDown={(e) => e.stopPropagation()}>
						<Space>
							<div style={{ width: 300 }}>
								<SelectDonVi
									selectId
									allowClear
									multiple
									value={selectedKeys as any}
									onChange={setSelectedKeys as any}
								/>
							</div>
							<Button
								type='primary'
								icon={<FilterOutlined />}
								onClick={() => {
									confirm();
								}}
							/>
						</Space>
						<div>
							{!isEmpty(selectedKeys) && (
								<Button
									style={{ padding: 0 }}
									type='link'
									onClick={() => {
										setSelectedKeys([]);
										confirm();
									}}
								>
									{intl.formatMessage({ id: 'thongtinchi.bangluong.taolai' })}
								</Button>
							)}
						</div>
					</div>
				);
			},
			render: (val, recordVal) => recordVal?.tenDonVi,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thuclinh' }),
			dataIndex: 'tongTien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val, recordVal) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtienphucap' }),
			dataIndex: 'tongTien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val, recordVal) => `${inputFormat((val ?? 0) + (recordVal?.thueTNCN ?? 0))} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucapantrua' }),
			dataIndex: 'tienPhuCapAnTrua',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucaptangthem' }),
			dataIndex: 'tienPhuCapTangThem',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucaophocvien' }),
			dataIndex: 'tienPhuCapHocVien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucapquychekhoan' }),
			dataIndex: 'tienPhuCapQuyCheKhoan',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' }),
			dataIndex: 'thuNhapKhac',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thueTNCN' }),
			dataIndex: 'thueTNCN',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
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
							!dataBangLuong?.quyenSuaDotHai ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
						}
						// disabled={rec.active}
						tooltip={
							!dataBangLuong?.quyenSuaDotHai ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
								? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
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

	useEffect(() => {
		getData();
	}, [page, limit, condition, thang, nam]);

	const FormThemMoiNew = (
		<FormThemMoi
			getData={() => {
				getData();
			}}
		/>
	);

	return (
		<>
			<TableStaticData
				columns={columns}
				hasTotal
				loading={loading}
				// modelName={'tochucnhansu.bangluongphasesecond'}
				// buttons={{ create: false, export: false }}
				// getData={getData}
				// dependencies={[page, limit, condition, thang, nam]}

				data={danhSach}
				otherButtons={[
					<>
						<ButtonExtend
							disabled={
								!dataBangLuong?.quyenSuaDotHai ||
								![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
									trangThaiBangLuong as ETrangThaiDuyetLuong,
								)
							}
							icon={<ImportOutlined />}
							onClick={() => {
								setVisibleImport(true);
							}}
						>
							{intl.formatMessage({ id: 'thongtinchi.bangluong.nhapdulieu' })}
						</ButtonExtend>

						<Dropdown
							overlay={
								<Menu
									items={[
										{
											label: intl.formatMessage({ id: 'thongtinchi.bangluong.maucoban' }),
											key: '1',
											icon: <ExportOutlined />,
											onClick: () => {
												setVisibleExport(true);
											},
										},
										// {
										//   label: 'Mẫu 07 (Mẫu 1)',
										//   key: '2',
										//   icon: <ExportOutlined />,
										//   onClick: () => {},
										// },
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
												// message.info('Tính năng đang phát triển');
												//@ts-ignore
												handleExportMauNganHangModel(+thang, +nam);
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

						{dataBangLuong?.quyenThaoTacDotHai && (
							<>
								{dataBangLuong?.buocHienTaiDotHai > 1 ? (
									<>
										<Popconfirm
											title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhanduyetbangluongtangthem' })}
											disabled={
												![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											onConfirm={() => {
												handleDuyetBangLuongDotHai(+(dataBangLuong?.thang ?? 0), +(dataBangLuong?.nam ?? 0), {
													trangThaiDuyet: ETrangThaiDuyetLuong.DUYET,
												});
											}}
										>
											<Tooltip
												title={
													![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
														trangThaiBangLuong as ETrangThaiDuyetLuong,
													)
														? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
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
													? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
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
											title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhanguiduyetbangluongtangthem' })}
											disabled={
												![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											onConfirm={() => {
												handleDuyetBangLuongDotHai(+(dataBangLuong?.thang ?? 0), +(dataBangLuong?.nam ?? 0), {
													trangThaiDuyet: ETrangThaiDuyetLuong.DUYET,
												});
											}}
										>
											<Tooltip
												title={
													![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
														trangThaiBangLuong as ETrangThaiDuyetLuong,
													)
														? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
														: intl.formatMessage({ id: 'thongtinchi.bangluong.guibangluong' })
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
				Form={FormThemMoiNew as any}
				widthDrawer={800}
			></TableStaticData>

			<Modal
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.yeucauchinhsua' })}
				open={visibleFormYeuCau}
				onCancel={() => setVisbleFormYeuCau(false)}
				footer={null}
			>
				<Form
					layout={'vertical'}
					onFinish={(val) => {
						handleDuyetBangLuongDotHai(+(dataBangLuong?.thang ?? 0), +(dataBangLuong?.nam ?? 0), {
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
			<ModalExport
				visible={visibleExport}
				modelName={'tochucnhansu.bangluongphasesecond'}
				onCancel={() => setVisibleExport(false)}
				fileName={`${intl.formatMessage({ id: 'thongtinchi.bangluong.danhsachdulieu' })}.xlsx`}
				//@ts-ignore
				condition={{ thang: +thang, nam: +nam }}
			/>
			<ModalImport
				visible={visibleImport}
				modelName={'tochucnhansu.bangluongphasesecond'}
				onCancel={() => setVisibleImport(false)}
				onOk={() => getData()}
				titleTemplate={`${intl.formatMessage({ id: 'thongtinchi.bangluong.bieumau' })}.xlsx`}
			/>
			<Modal
				open={visibleForm}
				onCancel={() => {
					setVisibleForm(false);
				}}
				footer={null}
				style={{ padding: 0 }}
				width={700}
			>
				<FormThemMoi getData={getData} />
			</Modal>
		</>
	);
};
export default BangLuongP2;
