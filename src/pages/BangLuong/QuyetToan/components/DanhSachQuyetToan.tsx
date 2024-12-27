import ExpandText from '@/components/ExpandText';
import { default as FormWaiting, default as formWaiting } from '@/components/Loading/FormWaiting';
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
import { history } from '@@/core/history';
import { useModel } from '@@/plugin-model/useModel';
import { CheckOutlined, CloseOutlined, EditOutlined, ExportOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Button, Dropdown, Form, Input, InputNumber, Menu, message, Modal, Popconfirm, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';

const DanhSachQuyetToan = () => {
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

	const query = history?.location?.query;
	const [visibleInit, setVisibleInit] = useState<boolean>(false);

	const getData = () => {
		getModel({ nam: +(query?.nam ?? moment().year()) });
	};

	const onCell = (rec: QuyetToan.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<QuyetToan.IRecord>[] = [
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
			dataIndex: 'tongTien',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Số tiền đã hưởng',
			dataIndex: 'soDaHuong',
			width: 150,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thu nhập khác',
			dataIndex: 'thuNhapKhac',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Số tiền còn lại',
			dataIndex: 'conLai',
			width: 120,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			align: 'left',
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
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
								? 'Bảng quyết toán đã được duyệt hoặc không có quyền thao tác'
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

	const handleInitDataQuyetToan = async (mucChi: number) => {
		try {
			FormWaiting('Hệ thống đang xử lý');
			const res = await handleInitData(query?.nam, mucChi);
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

	const handleDownloadMauModel = async (url: any, type?: '09' | 'nh' | 'coBan') => {
		try {
			formWaiting('Hệ thống đang xử lý');
			const res = await handleDownloadMau(url, { condition: { nam: +(query?.nam ?? moment().year()) } });
			if (res) {
				fileDownload(
					res?.data,
					type === '09'
						? `Mẫu 09 quyết toán lương tăng thêm năm ${query?.nam ?? moment().year()}.xlsx`
						: type === 'coBan'
						? `Mẫu cơ bản quyết toán lương tăng thêm năm ${query?.nam ?? moment().year()}.xlsx`
						: `Mẫu ngân hàng quyết toán lương tăng thêm năm ${query?.nam ?? moment().year()}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	useEffect(() => {
		if (query?.nam) {
			//@ts-ignore
			handleGetQuyTrinh(query?.nam);
		}
	}, [query]);

	return (
		<>
			<div style={{ marginBottom: 24 }}>
				<ViewQuyTrinh dataQuyTrinh={dataTrangThai?.duyetTruyLinh} currentStep={dataTrangThai?.buocHienTai} />
			</div>
			<TableBase
				hideCard
				getData={getData}
				params={{ nam: +(query?.nam ?? moment().year()) }}
				dependencies={[query, page, limit, condition]}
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
											label: 'Mẫu 09',
											key: '1',
											icon: <ExportOutlined />,
											onClick: () => {
												handleDownloadMauModel('truy-linh-09', '09');
											},
										},
										{
											label: 'Mẫu cơ bản',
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
											label: 'Mẫu ngân hàng',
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
							<ButtonExtend icon={<ExportOutlined />}>Xuất dữ liệu</ButtonExtend>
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
							Khởi tạo
						</ButtonExtend>

						{dataTrangThai?.quyenThaoTacTruyLinh && (
							<>
								{dataTrangThai?.buocHienTai > 1 ? (
									<>
										<Popconfirm
											title={`Bạn có chắc chắn muốn duyệt bảng quyết toán ?`}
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
											title={`Bạn có chắc chắn muốn gửi duyệt bảng quyết toán tăng thêm ?`}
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
														? 'Bảng quyết toán đã được duyệt hoặc không có quyền thao tác'
														: 'Gửi bảng quyết toán'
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
			/>
			<Modal
				destroyOnClose
				title={'Nhập mức chi'}
				visible={visibleInit}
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
					<Form.Item name={'mucChi'} label={'Mức chi'} rules={[...rules.required]}>
						<InputNumber placeholder='Mức chi' style={{ width: '100%' }} formatter={inputFormat} parser={inputParse} />
					</Form.Item>
					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							Khởi tạo
						</Button>
						<Button onClick={() => setVisibleInit(false)}>Đóng</Button>
					</div>
				</Form>
			</Modal>
			<Modal
				title={'Yêu cầu chỉnh sửa'}
				visible={visibleFormYeuCau}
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
		</>
	);
};
export default DanhSachQuyetToan;
