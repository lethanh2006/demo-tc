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
import { useIntl, useModel } from 'umi';
import SelectDotThu from '../../DotThu/components/Select';
import ThongTinThanhToan from '../ThanhToan/ThongTinThanhToan';
import ModalCauHinh from './ModalCauHinh';
import ModalPhatHanhHoaDon from './ModalPhatHanh';
import StatHoaDonDienTu from './Stat';
import View from './View';

const HoaDonDienTuPage = () => {
	const intl = useIntl();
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
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ma_hd' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ma_sv' }),
			width: 130,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ho_ten' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.gia_tri_hd' }),
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.chenh_lech_giao_dich' }),
			dataIndex: 'soTienChenhLech',
			width: 120,
			align: 'right',
			render: (val) => val && <span className='text-error'>{inputFormat(val)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</span>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.gia_tri_xuat_hd' }),
			width: 240,
			children: [
				{
					title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.xuat_truc_tiep' }),
					dataIndex: 'soTienXuatHoaDonTrucTiep',
					width: 120,
					align: 'right',
					render: (val, rec) =>
						rec.choPhepXuatTrucTiep && val ? (
							rec.trangThaiXuLy !== ETrangThaiXuLyHoaDonDienTu.CHUA_TAO ? (
								`${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`
							) : (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.chua_tao' })}</i>
							)
						) : null,
				},
				{
					title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.xuat_nhap' }),
					dataIndex: 'soTienXuatHoaDonNhap',
					width: 120,
					align: 'right',
					render: (val, rec) =>
						rec.choPhepXuatNhap && val ? (
							rec.trangThaiXuLy !== ETrangThaiXuLyHoaDonDienTu.CHUA_TAO ? (
								`${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`
							) : (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.hddt.chuatao' })}</i>
							)
						) : null,
				},
			],
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.trang_thai' }),
			dataIndex: 'trangThaiXuLy',
			align: 'center',
			width: 120,
			render: (val: ETrangThaiXuLyHoaDonDienTu) => val && <Tag color={colorTrangThaiXuLyHoaDonDienTu[val]}>{val}</Tag>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ngay_ht' }),
			align: 'center',
			dataIndex: 'finishedAt',
			sortable: true,
			width: 100,
			render: (val) => val && dayjs(val).format('DD/MM/YYYY'),
			hide: typeHoaDienDienTu === 'hoan-thanh',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.dot_thu' }),
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => <ExpandText>{rec.dotThu?.tenDot}</ExpandText>,
			hide: !!recDotThu?._id,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.loai_khoan_thu' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.thao_tac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.xem_chi_tiet' })}
						onClick={() => handleView(rec)}
						type='link'
						icon={<EyeOutlined />}
					/>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.thong_tin_thanh_toan' })}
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
			title={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.title' })}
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
							{
								key: 'all',
								value: 'all',
								label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.tat_ca_hd' }),
							},
							{
								key: 'nhap',
								value: 'nhap',
								label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.hd_xuat_nhap' }),
							},
							{
								key: 'tructiep',
								value: 'tructiep',
								label: intl.formatMessage({
									id: 'thongtinthu.hoadon.hoadondientu.filter.hd_xuat_truc_tiep',
								}),
							},
						]}
						style={{ width: 200 }}
					/>,
					<Segmented
						key='filter'
						value={trangThaiPhatHanh}
						onChange={(val) => setTrangThaiPhatHanh(val as any)}
						options={[
							{ value: 'all', label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.tat_ca' }) },
							{
								value: ETrangThaiXuLyHoaDonDienTu.CHUA_XU_LY,
								label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.chua_phat_hanh' }),
							},
							{
								value: ETrangThaiXuLyHoaDonDienTu.DA_XU_LY,
								label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.da_phat_hanh' }),
							},
						]}
					/>,
					<Checkbox key='ne' checked={locChenhLech} onChange={(val) => setLocChenhLech(val.target.checked)}>
						{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.loc_chenh_lech' })}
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
								? intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.tooltip.da_phat_hanh_tat_ca' })
								: // : !recDotThu?._id && !selectedIds?.length
									// ? 'Chưa chọn Đợt thu hoặc Phiếu thu nào để xuất hóa đơn'
									undefined
						}
					>
						{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.phat_hanh_hoa_don' })} (
						{selectedIds?.length || intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.filter.tat_ca' })})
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
							{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.loc_theo_thoi_gian' })}
						</span>
						<Select
							value={typeHoaDienDienTu}
							onChange={(val) => setTypeHoaDienDienTu(val as any)}
							options={[
								{
									value: 'hoan-thanh',
									label: intl.formatMessage({
										id: 'thongtinthu.hoadon.hoadondientu.ngay_hoan_thanh_pt',
									}),
								},
								{
									value: 'doi-soat',
									label: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ngay_doi_soat_gd' }),
								},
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
							{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.cap_nhat_thong_tin_hd' })}
						</ButtonExtend>
					</FilterHocKy>
				</div>

				<StatHoaDonDienTu />
			</TableBase>

			<div style={{ color: '#999' }}>
				<ul>
					<li>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.note1' })}</li>
					<li>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.note2' })}</li>
				</ul>
			</div>

			<ModalExpandable
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				okButtonProps={{ style: { display: 'none' } }}
				cancelText={intl.formatMessage({ id: 'global.button.dong' })}
				width={1100}
				title={`${intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.thanh_toan_phieu_thu' })} ${
					record?.identityCode ?? ''
				}`}
			>
				<ThongTinThanhToan getData={getData} />
			</ModalExpandable>

			<ModalPhatHanhHoaDon visible={visiblePhatHanh} setVisible={setVisiblePhatHanh} getData={getAllData} />

			<ModalCauHinh visible={visibleCauHinh} setVisible={setVisibleCauHinh} />
		</Card>
	);
};

export default HoaDonDienTuPage;
