import { history, useModel } from 'umi';
import { IColumn } from '@/components/Table/typing';
import ExpandText from '@/components/ExpandText';
import { Button, Card, Form, Input, message, Modal, Popconfirm, Select, Space, Tag, Tooltip } from 'antd';
import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import { useEffect, useState } from 'react';
import moment from 'moment';

import rules from '@/utils/rules';
import { BangLuong } from '@/services/BangLuong/typings';

const BangLuongPage = () => {
	const { danhSachDonVi, getDataDonVi, loading } = useModel('bangluong.bangluong');
	const [dataThang, setDataThang] = useState(moment().month());
	const [dataNam, setDataNam] = useState(moment().year());
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [recordBangChamCong, setRecordBangChamCong] = useState<BangLuong.Record>();
	const getData = async () => {
		await getDataDonVi(dataThang + 1, dataNam);
	};
	const onCell = (rec: BangLuong.Record) => ({
		onClick: () => {
			history.push(`/trien-khai-che-do-chinh-sach/bang-luong/${rec?._id}?thang=${dataThang + 1}&nam=${dataNam}`);
		},
		style: { cursor: 'pointer' },
	});

	const handleUpdateTrangThai = async (idDonVi: string, trangThai: any, ghiChu?: string) => {
		try {
			// const res = await updateTrangThai(idDonVi, dataThang + 1, dataNam, { trangThaiDuyet: trangThai, ghiChu: ghiChu });
			// if (res) {
			// 	message.success(
			// 		`${
			// 			trangThai === ETrangThaiDuyetLuong.DUYET ? 'Duyệt bảng lương thành công' : 'Từ chối bảng lương thành công'
			// 		}`,
			// 	);
			// 	setVisibleModal(false);
			// 	getData();
			// }
		} catch (e) {
			console.log(e);
		}
	};
	const columns: IColumn<BangLuong.Record>[] = [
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
			render: (val) => <ExpandText ellipsis={{ rows: 3 }}>{val}</ExpandText>,
			filterType: 'string',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			onCell,
			align: 'center',
			width: 120,
			// render: (val) => <Tag color={MapColorETrangThaiDuyetLuong?.[val as ETrangThaiDuyetLuong]}>{val}</Tag>,
		},

		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',

			render: (record: BangLuong.Record) => (
				<>
					{/*<Tooltip title='Duyệt'>*/}
					{/*	<Popconfirm*/}
					{/*		disabled={record?.trangThai !== ETrangThaiDuyetLuong.CHO_DUYET}*/}
					{/*		onConfirm={() => {*/}
					{/*			handleUpdateTrangThai(record?._id, ETrangThaiDuyetLuong.DUYET);*/}
					{/*		}}*/}
					{/*		title='Bạn có chắc chắn muốn duyệt bảng chấm công này ?'*/}
					{/*		placement='topLeft'*/}
					{/*	>*/}
					{/*		<Button*/}
					{/*			disabled={record?.trangThai !== ETrangThaiDuyetLuong.CHO_DUYET}*/}
					{/*			// onClick={() => {*/}
					{/*			// 	handleUpdateTrangThai(record?._id, ETrangThaiDuyetLuong.DUYET);*/}
					{/*			// }}*/}
					{/*			type='link'*/}
					{/*			icon={<CheckOutlined />}*/}
					{/*		/>*/}
					{/*	</Popconfirm>*/}
					{/*</Tooltip>*/}

					{/*<Tooltip title='Không duyệt'>*/}
					{/*	<Button*/}
					{/*		onClick={() => {*/}
					{/*			setRecordBangChamCong(record);*/}
					{/*			setVisibleModal(true);*/}
					{/*		}}*/}
					{/*		disabled={record?.trangThai !== ETrangThaiDuyetLuong.CHO_DUYET}*/}
					{/*		danger*/}
					{/*		type='link'*/}
					{/*		icon={<CloseOutlined />}*/}
					{/*	/>*/}
					{/*</Tooltip>*/}
					{/*<Tooltip title='Đặt lại trạng thái'>*/}
					{/*	<Popconfirm*/}
					{/*		disabled={record?.trangThai === ETrangThaiDuyetLuong.CHO_DUYET}*/}
					{/*		onConfirm={() => {*/}
					{/*			handleUpdateTrangThai(record?._id, ETrangThaiDuyetLuong.CHO_DUYET);*/}
					{/*		}}*/}
					{/*		title='Bạn có chắc chắn muốn đưa bảng chấm công này về trạng thái Chờ duyệt?'*/}
					{/*		placement='topLeft'*/}
					{/*	>*/}
					{/*		<Button*/}
					{/*			disabled={record?.trangThai === ETrangThaiDuyetLuong.CHO_DUYET}*/}
					{/*			danger*/}
					{/*			type='link'*/}
					{/*			icon={<UndoOutlined />}*/}
					{/*		/>*/}
					{/*	</Popconfirm>*/}
					{/*</Tooltip>*/}
				</>
			),
		},
	];

	useEffect(() => {
		getData();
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
						{/*	value={moment().set({ month: dataThang })}*/}
						{/*	pickerStyle={'month'}*/}
						{/*	format={'MMMM'}*/}
						{/*	onChange={(val) => {*/}
						{/*		const month = moment(val).month();*/}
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
							value={moment().set({ year: dataNam })}
							pickerStyle={'year'}
							format={'YYYY'}
							onChange={(val) => {
								const year = moment(val).year();
								setDataNam(year);
							}}
						/>
					</Space>
				</TableStaticData>
			</Card>
			<Modal
				title={'Không duyệt bảng chấm công'}
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				destroyOnClose
			>
				<Form
					layout={'vertical'}
					onFinish={(values) => {
						console.log('vaslue', values);
						handleUpdateTrangThai(
							recordBangChamCong?._id ?? '',
							'ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA',
							values?.ghiChu,
						);
					}}
				>
					<Form.Item name={'ghiChu'} label={'Ghi chú'} rules={[...rules.required]}>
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
export default BangLuongPage;
