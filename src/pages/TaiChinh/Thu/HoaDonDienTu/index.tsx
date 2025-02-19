import ExpandText from '@/components/ExpandText';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import type { IColumn, TFilter } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	ETransactionStatus,
	type ETransactionType,
	colorTransactionStatus,
	colorTransactionType,
	transactionPaymentLabel,
	transactionStatus,
	transactionType,
} from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { ExportOutlined, SettingOutlined } from '@ant-design/icons';
import { Modal, Segmented, Space, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import ThongTinThanhToan from '../HoaDon/ThanhToan/ThongTinThanhToan';
import ChiTietHoaDonDienTu from './components/ChiTiet';
import ModalPhatHanh from './components/ModalPhatHanh';
import StatHoaDonDienTu from './components/Stat';
import ModalCauHinh from './components/ModalCauHinh';

const HoaDonDienTuPage = () => {
	const {
		getModel,
		page,
		limit,
		filters,
		setFilters,
		selectedIds,
		danhSach,
		setSelectedIds,
		handleView,
		setCondition: setConditionGiaoDich,
		dataThongKeHoaDonDienTu,
		thongKeHoaDonDienTuModel,
	} = useModel('thu.giaodich');
	const [segmented, setSegmented] = useState<string>('1');
	const filterDate = filters?.find(
		(item) => item.field === 'ngayChotDoiSoat' && item.operator === EOperatorType.BETWEEN,
	)?.values;
	const [visiblePhatHanh, setVisiblePhatHanh] = useState<boolean>(false);
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [condition, setCondition] = useState<any>({});
	const [isHuyPhatHanh, setIsHuyPhatHanh] = useState<boolean>(false);
	const [visibleCauHinh, setVisibleCauHinh] = useState<boolean>(false);

	const getThongKe = () => {
		thongKeHoaDonDienTuModel({
			condition: filterDate?.length
				? { isDoiSoat: true, ...condition }
				: { isDoiSoat: true, ngayDoiSoat: moment().format('DD-MM-YYYY'), ...condition },
			filters: filters as any,
		});
	};

	const onChangeDate = (val: any) => {
		const temp: TFilter<GiaoDich.IRecord>[] = [...(filters ?? [])].filter((item) => item.field !== 'ngayChotDoiSoat');
		if (Array.isArray(val) && val.length === 2)
			temp.push({
				active: true,
				field: 'ngayChotDoiSoat',
				values: [moment(val[0]).startOf('d').toISOString(), moment(val[1]).endOf('d').toISOString()],
				operator: EOperatorType.BETWEEN,
			});
		setFilters(temp);
	};

	const onSegmentedChange = (val: string) => {
		setSegmented(val);
		setSelectedIds([]);
		setConditionGiaoDich({});

		setCondition(
			val === '2'
				? { choPhepXuatTrucTiep: false, hoanThanhXuatNhapHD: true }
				: val === '3'
				? { choPhepXuatTrucTiep: true, hoanThanhXuatNhapHD: true }
				: {},
		);
	};

	const getData = () =>
		getModel(
			filterDate?.length
				? { isDoiSoat: true, ...condition }
				: { isDoiSoat: true, ngayDoiSoat: moment().format('DD-MM-YYYY'), ...condition },
		);

	const onCell = (rec: GiaoDich.IRecord) => ({
		onClick: () => segmented !== '1' && handleView(rec),
		style: {
			cursor: segmented !== '1' ? 'pointer' : '',
			backgroundColor:
				(!!rec.hoanThanhXuatNhapHD && segmented === '1') ||
				(!!rec.hoanThanhXuatHD && !rec.huyXuatHD && segmented === '3')
					? 'rgb(231 255 207)'
					: !!rec.hoanThanhXuatHD && !!rec.huyXuatHD && segmented === '3'
					? 'rgb(255 230 229)'
					: '',
		},
	});

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã GD',
			dataIndex: 'identityCode',
			width: 120,
			align: 'center',
			filterType: 'string',
			onCell,
		},
		{
			title: 'Mã SV/CCCD',
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
			onCell,
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Phân loại',
			dataIndex: 'type',
			align: 'center',
			width: 100,
			render: (val: ETransactionType) => val && <Tag color={colorTransactionType[val]}>{transactionType[val]}</Tag>,
			onCell,
		},
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			width: 120,
			filterType: 'number',
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val)} VND`,
			onCell,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			width: 140,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(ETransactionStatus)?.map((val) => ({
				label: transactionStatus[val],
				value: val,
			})),
			render: (val: ETransactionStatus) => (
				<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
			),
			onCell,
		},
		{
			title: 'Nội dung',
			dataIndex: 'name',
			width: 220,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 140,
			filterType: 'select',
			filterData: Object.values(ETransactionPaymentType)?.map((val) => ({
				label: transactionPaymentLabel[val],
				value: val,
			})),
			render: (val: ETransactionPaymentType) => transactionPaymentLabel[val] ?? '',
			onCell,
		},
		{
			title: 'Thực hiện',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
			onCell,
		},
		{
			title: 'Ngày xử lý',
			dataIndex: 'ngayDoiSoat',
			width: 120,
			align: 'center',
			onCell,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			filterType: 'string',
			width: 160,
			render: (val) => <ExpandText>{val}</ExpandText>,
			onCell,
		},
		{ title: 'Người thực hiện', dataIndex: 'manualUserFullname', width: 120, filterType: 'string', onCell },
		{ title: 'Ngân hàng', dataIndex: 'bankName', width: 80, filterType: 'string', onCell },

		{
			title: 'Chốt đối soát',
			dataIndex: 'hoanThanhXuatNhapHD',
			align: 'center',
			width: 120,
			render: (val, rec) => (val ? <Tag color='green'>Đã chốt</Tag> : <Tag color='red'>Chưa chốt</Tag>),
			fixed: 'right',
			onCell,
			hide: segmented !== '1',
		},

		{
			title: 'Phát hành',
			dataIndex: 'hoanThanhXuatHD',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				!!rec?.huyXuatHD ? (
					<Tag color='red'>Hủy phát hành</Tag>
				) : val ? (
					<Tag color='green'>Đã phát hành</Tag>
				) : (
					<Tag color='red'>Chờ phát hành</Tag>
				),
			fixed: 'right',
			onCell,
			hide: segmented !== '3',
		},
	];

	return (
		<>
			<TableBase
				buttons={{ create: false }}
				columns={columns}
				getData={getData}
				dependencies={[page, limit, segmented]}
				modelName='thu.giaodich'
				title='Danh sách hóa đơn điện tử'
				otherProps={{
					rowKey: (rec: GiaoDich.IRecord) => rec._id,
					rowSelection:
						segmented !== '2'
							? {
									type: 'checkbox',
									selectedRowKeys: selectedIds ?? [],
									onChange: (selectedRowKeys: string[]) => setSelectedIds(selectedRowKeys),
									columnWidth: 40,
									getCheckboxProps: (rec: GiaoDich.IRecord) => ({
										disabled:
											segmented === '1'
												? rec.hoanThanhXuatNhapHD
												: segmented === '3' && (rec.hoanThanhXuatHD || rec.huyXuatHD),
									}),
									fixed: true,
							  }
							: undefined,
				}}
				otherButtons={[
					segmented !== '2' ? (
						<>
							<ButtonExtend
								key='1'
								icon={<ExportOutlined />}
								onClick={() => {
									setVisiblePhatHanh(true);
									setIsHuyPhatHanh(false);
								}}
								disabled={!danhSach?.length || (segmented === '3' && dataThongKeHoaDonDienTu?.soLuongChoPhatHanh === 0)}
							>
								{segmented === '1' ? (
									<>Chốt đối soát ({selectedIds?.length ? selectedIds.length : 'tất cả'})</>
								) : (
									<>Phát hành ({selectedIds?.length ? selectedIds.length : 'tất cả'})</>
								)}
							</ButtonExtend>
							{segmented === '3' ? (
								<ButtonExtend
									key='1'
									icon={<ExportOutlined />}
									onClick={() => {
										setVisiblePhatHanh(true);
										setIsHuyPhatHanh(true);
									}}
									disabled={
										!danhSach?.length || (segmented === '3' && dataThongKeHoaDonDienTu?.soLuongChoPhatHanh === 0)
									}
								>
									<>Hủy phát hành ({selectedIds?.length ? selectedIds.length : 'tất cả'})</>
								</ButtonExtend>
							) : null}
						</>
					) : (
						<></>
					),
				]}
				Form={ChiTietHoaDonDienTu}
				formProps={{ segmented }}
				widthDrawer={1000}
				extra={<ButtonExtend type='link' icon={<SettingOutlined />} onClick={() => setVisibleCauHinh(true)} />}
			>
				<>
					<Space wrap style={{ marginBottom: 12 }}>
						<span>Thời gian chốt đối soát</span>
						<MyDateRangePicker value={filterDate as any} onChange={(val: any) => onChangeDate(val)} allowClear />
						<Segmented
							value={segmented}
							onChange={(val) => onSegmentedChange(val as string)}
							options={[
								{ value: '1', label: 'Đã đối soát' },
								{ value: '2', label: 'Hóa đơn xuất nháp' },
								{ value: '3', label: 'Hóa đơn xuất trực tiếp' },
							]}
						/>
					</Space>

					<StatHoaDonDienTu segmented={segmented} condition={condition} getData={getThongKe} />
				</>
			</TableBase>

			<ModalPhatHanh
				visible={visiblePhatHanh}
				setVisible={setVisiblePhatHanh}
				segmented={segmented}
				getData={() => {
					getData();
					getThongKe();
				}}
				huyPhatHanh={isHuyPhatHanh}
			/>

			<Modal
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				bodyStyle={{ padding: 0 }}
				width={1100}
			>
				<ThongTinThanhToan setVisible={setVisibleModal} getData={getData} />
			</Modal>

			<ModalCauHinh visible={visibleCauHinh} setVisible={setVisibleCauHinh} />
		</>
	);
};

export default HoaDonDienTuPage;
