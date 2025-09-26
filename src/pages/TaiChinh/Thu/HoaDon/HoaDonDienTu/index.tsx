import ExpandText from '@/components/ExpandText';
import MyDatePicker from '@/components/MyDatePicker';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import { type IColumn } from '@/components/Table/typing';
import FilterHocKy from '@/pages/DaoTao/HocKy/Filter';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import {
	colorTrangThaiXuLyHoaDonDienTu,
	EMaTrangThaiThanhToan,
	ETrangThaiXuLyHoaDonDienTu,
} from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import {
	EyeOutlined,
	FileProtectOutlined,
	ReloadOutlined,
	SettingOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Card, Checkbox, Segmented, Select, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotThu from '../../DotThu/components/Select';
import ThongTinThanhToan from '../ThanhToan/ThongTinThanhToan';
import ModalCauHinh from './ModalCauHinh';
import ModalPhatHanhHoaDon from './ModalPhatHanh';
import StatHoaDonDienTu from './Stat';
import View from './View';

const HoaDonDienTuPage = () => {
	const { record: recHocKy } = useModel('daotao.hocky');
	const {
		getModel,
		page,
		limit,
		record,
		setRecord,
		handleView,
		selectedIds,
		thongKeHoaDonModel,
		dataThongKe,
		formSubmiting,
		capNhatHoaDonModel,
		typeHoaDienDienTu,
		setTypeHoaDienDienTu,
		currentDate,
		setCurrentDate,
		setSelectedIds,
	} = useModel('thu.hoadon');
	const { record: recDotThu, setRecord: setRecDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visiblePhatHanh, setVisiblePhatHanh] = useState<boolean>(false);
	const [locChenhLech, setLocChenhLech] = useState<boolean>(false);
	const [loaiXuatHd, setloaiXuatHd] = useState<string>('all');
	const [trangThaiPhatHanh, setTrangThaiPhatHanh] = useState<ETrangThaiXuLyHoaDonDienTu | 'all'>('all');
	const [visibleCauHinh, setVisibleCauHinh] = useState<boolean>(false);

	const getData = () =>
		getModel(
			{
				idDotThu: recDotThu?._id,
				ngayHienTai: typeHoaDienDienTu === 'doi-soat' ? undefined : dayjs(currentDate).startOf('D').toISOString(),
				ngayDoiSoat: typeHoaDienDienTu === 'doi-soat' ? dayjs(currentDate).format('DD-MM-YYYY') : undefined,
				// thongTinHoaDon: { $exist: true },
				trangThaiXuLy: trangThaiPhatHanh === 'all' ? undefined : trangThaiPhatHanh,
				soTienChenhLech: locChenhLech ? { $ne: 0 } : undefined,
				choPhepXuatNhap: loaiXuatHd === 'nhap' ? true : undefined,
				choPhepXuatTrucTiep: loaiXuatHd === 'tructiep' ? true : undefined,
			},
			undefined,
			undefined,
			undefined,
			undefined,
			'page/invoice',
		);

	const getAllData = () => {
		getData();
		thongKeHoaDonModel({ idDotThu: recDotThu?._id }, currentDate);
	};

	const handleHoaDon = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const onPhatHanh = () => {
		setVisiblePhatHanh(true);
	};

	const onKhoiTao = () => {
		if (currentDate)
			capNhatHoaDonModel(dayjs(currentDate).startOf('D').format('DD-MM-YYYY'), typeHoaDienDienTu === 'doi-soat')
				.then(() => {
					getAllData();
				})
				.catch(console.log);
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã HĐ',
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 130,
			render: (val, rec) => (
				<span className={rec.trangThaiXuLy === ETrangThaiXuLyHoaDonDienTu.DA_XU_LY ? 'text-success fw500' : undefined}>
					{val}
				</span>
			),
		},
		{
			title: 'Mã SV/CCCD',
			width: 130,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			width: 160,
			dataIndex: 'userFullname',
			filterType: 'string',
		},
		// {
		// 	title: 'Trạng thái',
		// 	dataIndex: 'status',
		// 	align: 'center',
		// 	width: 150,
		// 	render: (val: EMaTrangThaiThanhToan) =>
		// 		val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
		// 	filterType: 'select',
		// 	filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({
		// 		label: ETrangThaiThanhToan[item],
		// 		value: item,
		// 	})),
		// },
		{
			title: 'Giá trị HĐ',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Chênh lệch giao dịch',
			dataIndex: 'soTienChenhLech',
			width: 120,
			align: 'right',
			render: (val) => val && <span className='text-error'>{inputFormat(val)} VND</span>,
		},
		{
			title: 'Giá trị xuất hóa đơn',
			width: 240,
			children: [
				{
					title: 'Xuất trực tiếp',
					dataIndex: 'soTienXuatHoaDonTrucTiep',
					width: 120,
					align: 'right',
					render: (val, rec) =>
						rec.choPhepXuatTrucTiep && val ? (
							rec.trangThaiXuLy !== ETrangThaiXuLyHoaDonDienTu.CHUA_TAO ? (
								`${inputFormat(val)} VND`
							) : (
								<i>Chưa tạo</i>
							)
						) : null,
				},
				{
					title: 'Xuất nháp',
					dataIndex: 'soTienXuatHoaDonNhap',
					width: 120,
					align: 'right',
					render: (val, rec) =>
						rec.choPhepXuatNhap && val ? (
							rec.trangThaiXuLy !== ETrangThaiXuLyHoaDonDienTu.CHUA_TAO ? (
								`${inputFormat(val)} VND`
							) : (
								<i>Chưa tạo</i>
							)
						) : null,
				},
			],
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThaiXuLy',
			align: 'center',
			width: 120,
			render: (val: ETrangThaiXuLyHoaDonDienTu) => val && <Tag color={colorTrangThaiXuLyHoaDonDienTu[val]}>{val}</Tag>,
		},
		{
			title: 'Ngày HT',
			align: 'center',
			dataIndex: 'finishedAt',
			sortable: true,
			width: 100,
			render: (val) => val && dayjs(val).format('DD/MM/YYYY'),
			hide: typeHoaDienDienTu === 'hoan-thanh',
		},
		{
			title: 'Đợt thu',
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => <ExpandText>{rec.dotThu?.tenDot}</ExpandText>,
			hide: !!recDotThu?._id,
		},
		{
			title: 'Loại khoản thu',
			width: 280,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems
						?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
						?.map((item) => <div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>)}
				</ExpandText>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Xem chi tiết' onClick={() => handleView(rec)} type='link' icon={<EyeOutlined />} />
					<ButtonExtend
						tooltip='Thông tin thanh toán'
						onClick={() => handleHoaDon(rec)}
						type='link'
						className='text-success'
						icon={<UnorderedListOutlined />}
					/>
				</>
			),
		},
	];

	return (
		<Card
			title='Hóa đơn điện tử'
			extra={<ButtonExtend type='link' icon={<SettingOutlined />} onClick={() => setVisibleCauHinh(true)} />}
		>
			<TableBase
				columns={columns}
				getData={getData}
				onReload={getAllData}
				buttons={{ create: false }}
				dependencies={[
					page,
					limit,
					recDotThu?._id,
					currentDate,
					trangThaiPhatHanh,
					locChenhLech,
					typeHoaDienDienTu,
					loaiXuatHd,
				]}
				modelName='thu.hoadon'
				hideCard
				Form={View}
				widthDrawer={1000}
				rowSelection
				detailRow={{
					getCheckboxProps: (rec: HoaDon.IRecord) => ({
						disabled: rec.trangThaiXuLy === ETrangThaiXuLyHoaDonDienTu.DA_XU_LY,
					}),
				}}
				otherProps={{ rowKey: (rec: HoaDon.IRecord) => rec._id }}
				otherButtons={[
					<Select
						key='loai'
						value={loaiXuatHd}
						onChange={(val) => setloaiXuatHd(val)}
						options={[
							{ key: 'all', value: 'all', label: 'Tất cả hóa đơn' },
							{ key: 'nhap', value: 'nhap', label: 'Hóa đơn xuất nháp' },
							{ key: 'tructiep', value: 'tructiep', label: 'Hóa đơn xuất trực tiếp' },
						]}
						style={{ width: 200 }}
					/>,
					<Segmented
						key='filter'
						value={trangThaiPhatHanh}
						onChange={(val) => setTrangThaiPhatHanh(val as any)}
						options={[
							{ value: 'all', label: 'Tất cả' },
							{ value: ETrangThaiXuLyHoaDonDienTu.CHUA_XU_LY, label: 'Chưa phát hành' },
							{ value: ETrangThaiXuLyHoaDonDienTu.DA_XU_LY, label: 'Đã phát hành' },
						]}
					/>,
					<Checkbox key='ne' checked={locChenhLech} onChange={(val) => setLocChenhLech(val.target.checked)}>
						Lọc chênh lệch
					</Checkbox>,
					<ButtonExtend
						key='publish'
						type='primary'
						className='btn-success'
						icon={<FileProtectOutlined />}
						onClick={onPhatHanh}
						disabled={
							dataThongKe?.tongBill === dataThongKe?.tongDaPhatHanh
							// || (!recDotThu?._id && !selectedIds?.length)
						}
						tooltip={
							dataThongKe?.tongBill === dataThongKe?.tongDaPhatHanh
								? 'Đã phát hành tất cả hóa đơn'
								: // : !recDotThu?._id && !selectedIds?.length
									// ? 'Chưa chọn Đợt thu hoặc Phiếu thu nào để xuất hóa đơn'
									undefined
						}
					>
						Phát hành hóa đơn ({selectedIds?.length || 'Tất cả'})
					</ButtonExtend>,
				]}
			>
				<div style={{ marginBottom: 12 }}>
					<FilterHocKy isSetHocKy allowClear>
						<SelectDotThu
							value={recDotThu?._id}
							onChange={(val: any) => {
								setRecDotThu(danhSachDotThu.find((item) => item._id === val));
							}}
							style={{ width: 300 }}
							allowClear
							condition={{ maHocKy: recHocKy?.ma }}
						/>

						<span className='fw500 text-error' style={{ fontSize: 16 }}>
							Lọc theo thời gian
						</span>
						<Select
							value={typeHoaDienDienTu}
							onChange={(val) => setTypeHoaDienDienTu(val as any)}
							options={[
								{ value: 'hoan-thanh', label: 'Ngày hoàn thành phiếu thu' },
								{ value: 'doi-soat', label: 'Ngày đối soát giao dịch' },
							]}
							style={{ width: 200 }}
						/>
						<MyDatePicker
							value={currentDate as any}
							onChange={(val: any) => {
								setCurrentDate(val);
								setSelectedIds([]);
							}}
						/>

						<ButtonExtend icon={<ReloadOutlined />} onClick={onKhoiTao} loading={formSubmiting}>
							Cập nhật thông tin hóa đơn
						</ButtonExtend>
					</FilterHocKy>
				</div>

				<StatHoaDonDienTu />
			</TableBase>

			<div style={{ color: '#999' }}>
				<ul>
					<li>Mặc định hệ thống sẽ hiển thị các Phiếu thu đã hoàn thành trong ngày hôm qua</li>
					<li>Chênh lệch giao dịch = Số tiền hóa đơn - Số tiền thu được đã đối soát trong ngày</li>
				</ul>
			</div>

			<ModalExpandable
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				okButtonProps={{ style: { display: 'none' } }}
				cancelText='Đóng'
				width={1100}
				title={`Thanh toán phiếu thu ${record?.identityCode ?? ''}`}
			>
				<ThongTinThanhToan getData={getData} />
			</ModalExpandable>

			<ModalPhatHanhHoaDon visible={visiblePhatHanh} setVisible={setVisiblePhatHanh} getData={getAllData} />

			<ModalCauHinh visible={visibleCauHinh} setVisible={setVisibleCauHinh} />
		</Card>
	);
};

export default HoaDonDienTuPage;
