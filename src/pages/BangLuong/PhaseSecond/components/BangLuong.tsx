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
import { useModel, useSearchParams } from 'umi';

const BangLuongP2 = (props: { idDonVi?: string }) => {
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
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 120,
			onCell,
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'hoTen',
			width: 150,
			onCell,
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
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
									Tạo lại
								</Button>
							)}
						</div>
					</div>
				);
			},
			render: (val, recordVal) => recordVal?.tenDonVi,
		},
		{
			title: 'Thực lĩnh',
			dataIndex: 'tongTien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val, recordVal) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng tiền phụ cấp',
			dataIndex: 'tongTien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val, recordVal) => `${inputFormat((val ?? 0) + (recordVal?.thueTNCN ?? 0))} VND`,
		},
		{
			title: 'Phụ cấp ăn trưa',
			dataIndex: 'tienPhuCapAnTrua',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp tăng thêm',
			dataIndex: 'tienPhuCapTangThem',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp học viện',
			dataIndex: 'tienPhuCapHocVien',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp quy chế, khoán',
			dataIndex: 'tienPhuCapQuyCheKhoan',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thu nhập khác',
			dataIndex: 'thuNhapKhac',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thuế TNCN',
			dataIndex: 'thueTNCN',
			width: 160,
			onCell,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thao tác',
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
								? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
								: 'Chỉnh sửa'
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
							Nhập dữ liệu
						</ButtonExtend>

						<Dropdown
							overlay={
								<Menu
									items={[
										{
											label: 'Mẫu cơ bản',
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
											label: 'Mẫu ngân hàng',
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
								Xuất dữ liệu
							</ButtonExtend>
						</Dropdown>

						{dataBangLuong?.quyenThaoTacDotHai && (
							<>
								{dataBangLuong?.buocHienTaiDotHai > 1 ? (
									<>
										<Popconfirm
											title={`Bạn có chắc chắn muốn duyệt bảng lương tăng thêm ?`}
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
													? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
													: 'Yêu cầu chỉnh sửa'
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
												Yêu cầu chỉnh sửa
											</Button>
										</Tooltip>
										{/*</Popconfirm>*/}
									</>
								) : (
									<>
										<Popconfirm
											title={`Bạn có chắc chắn muốn gửi duyệt bảng lương tăng thêm ?`}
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
														? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
														: 'Gửi bảng lương'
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
								)}
							</>
						)}
					</>,
				]}
				Form={FormThemMoiNew as any}
				widthDrawer={800}
			></TableStaticData>

			<Modal
				title={'Yêu cầu chỉnh sửa'}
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
					<Form.Item name={'ghiChu'} label={'Lý do'} rules={[...rules?.required]}>
						<Input.TextArea placeholder={'Nhập lý do'} />
					</Form.Item>
					<div style={{ textAlign: 'center', marginTop: 24 }}>
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							Lưu
						</Button>
						<Button
							onClick={() => {
								setVisbleFormYeuCau(false);
							}}
						>
							Đóng
						</Button>
					</div>
				</Form>
			</Modal>
			<ModalExport
				visible={visibleExport}
				modelName={'tochucnhansu.bangluongphasesecond'}
				onCancel={() => setVisibleExport(false)}
				fileName={`Danh sách ${'dữ liệu'}.xlsx`}
				//@ts-ignore
				condition={{ thang: +thang, nam: +nam }}
			/>
			<ModalImport
				visible={visibleImport}
				modelName={'tochucnhansu.bangluongphasesecond'}
				onCancel={() => setVisibleImport(false)}
				onOk={() => getData()}
				titleTemplate={`Biểu mẫu .xlsx`}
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
