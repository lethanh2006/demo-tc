import ExpandText from '@/components/ExpandText';
import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { Button, Card, Form, Input, Modal, Popconfirm, Select, Space, Tag, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { history, useModel } from 'umi';

import { ETrangThaiDuyetLuong, MapColorETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { ELoaiBangLuong } from '@/services/ToChucNhanSu/BangLuong/constants';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { CheckOutlined, CloseOutlined, EyeOutlined, UndoOutlined } from '@ant-design/icons';

const DanhSachDonVi = (props: { type?: ELoaiBangLuong }) => {
	const {
		danhSachDonVi,
		getDataDonVi,
		loading,
		dataQuyen,
		handleCheckQuyenGiamDoc,
		handleUpdateTrangThaiBangLuong,
		handleUpdateTrangThaiBangLuongTangThem,
		handleUpdateTrangThaiBangLuongLamThemGio,
		setRecordDonVi,
		recordDonVi,
	} = useModel('tochucnhansu.bangluong');
	const { type } = props;
	const [dataThang, setDataThang] = useState(dayjs().month());
	const [dataNam, setDataNam] = useState(dayjs().year());
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const redirect =
		type === ELoaiBangLuong.LUONG_CO_BAN
			? '/chi/luong-co-ban'
			: type === ELoaiBangLuong.LAM_THEM_GIO
				? '/chi/thanh-toan-lam-them-gio'
				: '/chi/luong-tang-them';

	const getData = async () => {
		await getDataDonVi(dataThang + 1, dataNam);
	};

	const onCell = (rec: BangLuong.IDsDonVi) => ({
		onClick: () => {
			// history.push(`/bang-luong/bang-luong-page/${rec?._id}?thang=${dataThang + 1}&nam=${dataNam}&type=${type}`);
			history.push(`${redirect}/${rec?._id}?thang=${dataThang + 1}&nam=${dataNam}&type=${type}`);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<BangLuong.IDsDonVi>[] = [
		{
			title: 'Mã đơn vị',
			dataIndex: 'maDonVi',
			width: 120,
			align: 'center',
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			dataIndex: 'ten',
			width: 220,
			filterType: 'string',
			// filterCustomSelect: <SelectDonVi multiple />,
			onCell,
			render: (val, rec) => rec?.ten,
		},
		{
			title: 'Số lượng nhân sự',
			dataIndex: 'soLuongNhanSu',
			width: 120,
			filterType: 'number',
			align: 'center',
			onCell,
			sortable: true,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 220,
			render: (val, recordVal) => {
				const ghiChu =
					type === ELoaiBangLuong.LUONG_CO_BAN
						? recordVal?.ghiChu
						: type === ELoaiBangLuong.LAM_THEM_GIO
							? recordVal?.ghiChuLamThemGio
							: recordVal?.ghiChuLuongDotHai;
				return <ExpandText ellipsis={{ rows: 3 }}>{ghiChu}</ExpandText>;
			},
			filterType: 'string',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThaiDuyet',
			onCell,
			align: 'center',
			width: 120,
			render: (val, recordVal) => {
				const trangThai =
					type === ELoaiBangLuong.LUONG_CO_BAN
						? recordVal?.trangThaiDuyet
						: type === ELoaiBangLuong.LAM_THEM_GIO
							? recordVal?.trangThaiDuyetLamThem
							: recordVal?.trangThaiDuyetDotHai;
				return <Tag color={MapColorETrangThaiDuyetLuong?.[trangThai as ETrangThaiDuyetLuong]}>{trangThai}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (recordVal: BangLuong.IDsDonVi) => {
				const trangThai =
					type === ELoaiBangLuong.LUONG_CO_BAN
						? recordVal?.trangThaiDuyet
						: type === ELoaiBangLuong.LAM_THEM_GIO
							? recordVal?.trangThaiDuyetLamThem
							: recordVal?.trangThaiDuyetDotHai;
				return (
					<>
						{dataQuyen?.isGiamDoc ? (
							<>
								<Popconfirm
									title={'Bạn có chắc chắn duyệt bảng lương cho đơn vị này'}
									onConfirm={() => {
										if (type === ELoaiBangLuong.LUONG_CO_BAN) {
											handleUpdateTrangThaiBangLuong(
												recordVal?._id ?? '',
												recordVal?.thang,
												recordVal?.nam,
												ETrangThaiDuyetLuong.DUYET,
												undefined,
												undefined,
												getData,
											);
										} else {
											if (type === ELoaiBangLuong.LAM_THEM_GIO) {
												handleUpdateTrangThaiBangLuongLamThemGio(
													recordVal?._id ?? '',
													recordVal?.thang,
													recordVal?.nam,
													ETrangThaiDuyetLuong.DUYET,
													undefined,
													undefined,
													getData,
												);
											} else {
												handleUpdateTrangThaiBangLuongTangThem(
													recordVal?._id ?? '',
													recordVal?.thang,
													recordVal?.nam,
													ETrangThaiDuyetLuong.DUYET,
													undefined,
													undefined,
													getData,
												);
											}
										}
									}}
								>
									<Tooltip title='Duyệt'>
										<Button
											disabled={[
												ETrangThaiDuyetLuong.DUYET,
												// ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
												ETrangThaiDuyetLuong.CHUA_GUI,
											].includes(trangThai as ETrangThaiDuyetLuong)}
											type='link'
											icon={<CheckOutlined />}
										/>
									</Tooltip>
								</Popconfirm>

								<Tooltip title='Yêu cầu chỉnh sửa'>
									<Button
										disabled={[
											ETrangThaiDuyetLuong.DUYET,
											ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
											ETrangThaiDuyetLuong.CHUA_GUI,
										].includes(trangThai as ETrangThaiDuyetLuong)}
										danger
										onClick={() => {
											setRecordDonVi(recordVal);
											setVisibleModal(true);
										}}
										type='link'
										icon={<CloseOutlined />}
									/>
								</Tooltip>
								<Popconfirm
									disabled={trangThai !== ETrangThaiDuyetLuong.DUYET}
									title={'Bạn có chắc chắn đổi lại trạng thái bảng lương cho đơn vị này'}
									onConfirm={() => {
										if (type === ELoaiBangLuong.LUONG_CO_BAN) {
											handleUpdateTrangThaiBangLuong(
												recordVal?._id ?? '',
												recordVal?.thang,
												recordVal?.nam,
												ETrangThaiDuyetLuong.CHO_DUYET,
												undefined,
												undefined,
												getData,
											);
										} else {
											if (type === ELoaiBangLuong.LAM_THEM_GIO) {
												handleUpdateTrangThaiBangLuongLamThemGio(
													recordVal?._id ?? '',
													recordVal?.thang,
													recordVal?.nam,
													ETrangThaiDuyetLuong.CHO_DUYET,
													undefined,
													undefined,
													getData,
												);
											} else {
												handleUpdateTrangThaiBangLuongTangThem(
													recordVal?._id ?? '',
													recordVal?.thang,
													recordVal?.nam,
													ETrangThaiDuyetLuong.CHO_DUYET,
													undefined,
													undefined,
													getData,
												);
											}
										}
									}}
								>
									<Tooltip title='Đổi lại trạng thái chờ duyệt'>
										<Button
											disabled={trangThai !== ETrangThaiDuyetLuong.DUYET}
											onClick={() => {}}
											type='link'
											icon={<UndoOutlined />}
										/>
									</Tooltip>
								</Popconfirm>
							</>
						) : (
							<Tooltip title='Xem chi tiết'>
								<Button
									onClick={() => {
										history.push(`/bang-luong/bang-luong-page/${recordVal?._id}?thang=${dataThang + 1}&nam=${dataNam}`);
										// setRecordChamCong(record);
										// setVisibleModalChamCong(true);
									}}
									type='link'
									icon={<EyeOutlined />}
								/>
							</Tooltip>
						)}
					</>
				);
			},
		},
	];

	useEffect(() => {
		getData();
		handleCheckQuyenGiamDoc();
	}, [dataThang, dataNam]);

	return (
		<>
			<Card title={'Bảng lương'}>
				<TableStaticData addStt data={danhSachDonVi} columns={columns} loading={loading}>
					<Space>
						{/*<Popconfirm*/}
						{/*	title={'Bạn có chắc chắn muốn duyệt tất cả bảng chấm công của các đơn vị không ?'}*/}
						{/*	onConfirm={() => {*/}
						{/*		message.info('Tính năng đang phát triển!');*/}
						{/*	}}*/}
						{/*>*/}
						{/*	<Button type={'primary'}>Duyệt bảng chấm công</Button>*/}
						{/*</Popconfirm>*/}
						{/*<MyDatePicker*/}
						{/*	value={dayjs().set({ month: dataThang })}*/}
						{/*	pickerStyle={'month'}*/}
						{/*	format={'MMMM'}*/}
						{/*	onChange={(val) => {*/}
						{/*		const month = dayjs(val).month();*/}
						{/*		setDataThang(month);*/}
						{/*	}}*/}
						{/*/>*/}
						<Select
							value={dataThang + 1}
							onChange={(value) => {
								setDataThang(value - 1);
							}}
							placeholder={'Chọn tháng'}
							options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
								value: val,
								label: `Tháng ${val}`,
							}))}
						/>
						<MyDatePicker
							value={dayjs().set({ year: dataNam })}
							pickerStyle={'year'}
							format={'YYYY'}
							onChange={(val) => {
								const year = dayjs(val).year();
								setDataNam(year);
							}}
						/>
					</Space>
				</TableStaticData>
			</Card>
			<Modal
				title={'Yêu cầu chỉnh sửa'}
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				destroyOnClose
			>
				<Form
					layout={'vertical'}
					onFinish={(values) => {
						if (type === ELoaiBangLuong.LUONG_CO_BAN) {
							handleUpdateTrangThaiBangLuong(
								recordDonVi?._id ?? '',
								recordDonVi?.thang,
								recordDonVi?.nam,
								ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
								values?.ghiChu,
								undefined,
								getData,
							).then(() => {
								setVisibleModal(false);
							});
						} else {
							if (type === ELoaiBangLuong.LAM_THEM_GIO) {
								handleUpdateTrangThaiBangLuongLamThemGio(
									recordDonVi?._id ?? '',
									recordDonVi?.thang,
									recordDonVi?.nam,
									ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
									values?.ghiChu,
									undefined,
									getData,
								).then(() => {
									setVisibleModal(false);
								});
							} else {
								handleUpdateTrangThaiBangLuongTangThem(
									recordDonVi?._id ?? '',
									recordDonVi?.thang,
									recordDonVi?.nam,
									ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
									values?.ghiChu,
									undefined,
									getData,
								).then(() => {
									setVisibleModal(false);
								});
							}
						}
					}}
				>
					<Form.Item name={'ghiChu'} label={'Lý do'} rules={[...rules.required]}>
						<Input.TextArea rows={3} />
					</Form.Item>

					<Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
								Lưu
							</Button>
							<Button onClick={() => setVisibleModal(false)}>Đóng</Button>
						</div>
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
};
export default DanhSachDonVi;
