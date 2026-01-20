import ExpandText from '@/components/ExpandText';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import { EOperatorType } from '@/components/Table/constant';
import type { IColumn, TFilter } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import SelectPhanVungCuaToi from '@/pages/Core/PhanVungUser/Select';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	ETransactionStatus,
	ETransactionType,
	colorTransactionStatus,
	colorTransactionType,
	transactionPaymentLabel,
	transactionStatus,
	transactionType,
} from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { BankOutlined, CheckOutlined, CloseOutlined, DollarOutlined, SwapOutlined } from '@ant-design/icons';
import { Button, Card, Segmented, Space, Tag } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import ThongTinThanhToan from '../HoaDon/ThanhToan/ThongTinThanhToan';
import ModalThanhToanNganHang from '../HoaDon/ThanhToanKTM/ModalThanhToanNganHang';
import ConfirmHuyGiaoDich from './components/ConfirmHuy';
import Form from './components/Form';
import ModalAcceptRefund from './components/ModalAcceptRefund';
import ModalDoiSoatNganHang from './components/ModalDoiSoatNganHang';
import ModalGachNo from './components/ModalGachNo';

const GiaoDichPage = (props: { idDotThu?: string; userSsoId?: string; hideCard?: boolean; isHoanTien?: boolean }) => {
	const { getModel, page, limit, filters, setFilters, setRecord, setSelectedIds, selectedIds } =
		useModel('thu.giaodich');
	const { getOneModel, record: recHoaDon } = useModel('thu.hoadon');
	const { record: recDotThu, getByIdModel: getDotThu } = useModel('thu.dotthu');
	const { record: recPhanVung, danhSach: danhSachPhanVung, setRecord: setPhanVung } = useModel('core.phanvunguser');
	const [visibleTraCuu, setVisibleTraCuu] = useState<boolean>(false);
	const [kieuThanhToan, setKieuThanhToan] = useState<ETransactionType | undefined>(ETransactionType.DEPOSIT);
	const [visibleCancel, setVisibleCancel] = useState<boolean>(false);
	const [visibleAccept, setVisibleAccept] = useState<boolean>(false);
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);
	const [visibleGachNo, setVisibleGachNo] = useState<boolean>(false);
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const { idDotThu, userSsoId, hideCard, isHoanTien } = props;
	const intl = useIntl();
	const filterDate = filters?.find(
		(item) => item.field === 'transactionDate' && item.operator === EOperatorType.BETWEEN,
	)?.values;
	const condition = { type: isHoanTien ? ETransactionType.REFUND : kieuThanhToan, idDotThu, userSsoId };
	const allPhanVung = useCheckAccess('tai-chinh|all-partition');

	const getData = () =>
		(!!allPhanVung || !!recPhanVung?.dataPartitionCode) &&
		getModel(
			condition,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);

	const onChangeDate = (val: any) => {
		const temp: TFilter<GiaoDich.IRecord>[] = [...(filters ?? [])].filter((item) => item.field !== 'transactionDate');
		if (Array.isArray(val) && val.length === 2)
			temp.push({
				active: true,
				field: 'transactionDate',
				values: [dayjs(val[0]).startOf('d').toISOString(), dayjs(val[1]).endOf('d').toISOString()],
				operator: EOperatorType.BETWEEN,
			});
		setFilters(temp);
	};

	const onDelete = (rec: GiaoDich.IRecord) => () => {
		setRecord(rec);
		setVisibleCancel(true);
	};

	const onAcceptRefund = (rec: GiaoDich.IRecord) => () => {
		setSelectedIds([rec.identityCode]);
		setVisibleAccept(true);
	};

	const onPay = (tran: GiaoDich.IRecord) => async () => {
		// Get đợt thu trước khi hiển thị modal để lấy thông tin kênh thanh toán
		if (recDotThu?._id !== tran.idDotThu || (!!recDotThu.kenhThanhToanId && !recDotThu.kenhThanhToan?._id))
			await getDotThu(tran.idDotThu);
		// Set record để hiển thị thông tin thanh toán
		setRecord(tran);
		setVisibleThanhToan(true);
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.magd' }),
			dataIndex: 'identityCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.masvcccd' }),
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
			hide: !!userSsoId,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.hoten' }),
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
			hide: !!userSsoId,
		},
		// {
		// 	title: 'SĐT',
		// 	dataIndex: 'userPhone',
		// 	width: 120,
		// 	filterType: 'string',
		// 	render: (val) => val && formatPhoneNumber(val),
		// 	hide: !!userSsoId,
		// },
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.phanloai' }),
			dataIndex: 'type',
			align: 'center',
			width: 100,
			render: (val: ETransactionType) => val && <Tag color={colorTransactionType[val]}>{transactionType[val]}</Tag>,
			hide: !!kieuThanhToan,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.sotiengiaodich' }),
			dataIndex: 'amount',
			width: 120,
			filterType: 'number',
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.trangthai' }),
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
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.noidung' }),
			dataIndex: 'name',
			width: 220,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.mahd' }),
			dataIndex: 'billIdentityCode',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				val && (
					<a
						onClick={() => {
							getOneModel({ identityCode: rec?.billIdentityCode });
							setVisibleModal(true);
						}}
					>
						{val}
					</a>
				),
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.hinhthuc' }),
			dataIndex: 'paymentType',
			width: 140,
			filterType: 'select',
			filterData: Object.values(ETransactionPaymentType)?.map((val) => ({
				label: transactionPaymentLabel[val],
				value: val,
			})),
			render: (val: ETransactionPaymentType) => transactionPaymentLabel[val] ?? '',
			hide: isHoanTien,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.thuchien' }),
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.hoanthanh' }),
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.doisoat' }),
			dataIndex: 'ngayDoiSoat',
			width: 100,
			align: 'center',
			filterType: 'date',
			sortable: true,
			render: (val) =>
				val ? (
					dayjs(val, 'DD-MM-YYYY').format('DD/MM/YYYY')
				) : (
					<i>{intl.formatMessage({ id: 'thongtinthu.giaodich.chuadoisoat' })}</i>
				),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.ghichu' }),
			dataIndex: 'ghiChu',
			filterType: 'string',
			width: 160,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.nguoithuchien' }),
			dataIndex: 'manualUserFullname',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.nganhang' }),
			dataIndex: 'bankName',
			width: 80,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.thaotac' }),
			width: isHoanTien || kieuThanhToan === ETransactionType.REFUND ? 60 : 90,
			align: 'center',
			fixed: 'right',
			render: (val, rec) => (
				<>
					{!isHoanTien && kieuThanhToan !== ETransactionType.REFUND ? (
						<ButtonExtend
							disabled={rec.status === ETransactionStatus.SUCCESS || rec.type !== ETransactionType.DEPOSIT}
							icon={<SwapOutlined />}
							tooltip={intl.formatMessage({ id: 'thongtinthu.giaodich.gachnogiaodich' })}
							type='link'
							onClick={() => {
								setRecord(rec);
								setVisibleGachNo(true);
							}}
						/>
					) : null}

					{rec.type === ETransactionType.DEPOSIT && rec.isManual ? (
						<ButtonExtend
							disabled={rec.status === ETransactionStatus.CANCEL}
							icon={<CloseOutlined />}
							tooltip={intl.formatMessage({ id: 'thongtinthu.giaodich.huygiaodich' })}
							danger
							type='link'
							onClick={onDelete(rec)}
						/>
					) : rec.type === ETransactionType.DEPOSIT ? (
						<ButtonExtend
							disabled={rec.status !== ETransactionStatus.PENDING}
							icon={<DollarOutlined />}
							tooltip={intl.formatMessage({ id: 'thongtinthu.giaodich.thanhtoanktm' })}
							className='btn-success'
							type='link'
							onClick={onPay(rec)}
						/>
					) : rec.type === ETransactionType.REFUND ? (
						<ButtonExtend
							disabled={rec.status !== ETransactionStatus.PENDING}
							icon={<CheckOutlined />}
							tooltip={intl.formatMessage({ id: 'thongtinthu.giaodich.chapnhan' })}
							className='btn-success'
							type='link'
							onClick={onAcceptRefund(rec)}
						/>
					) : null}
				</>
			),

			hide: kieuThanhToan === ETransactionType.INTERNAL || kieuThanhToan === ETransactionType.WITHDRAW,
		},
	];

	const mainContent = () => (
		<>
			<TableBase
				hideCard
				buttons={{ create: false, import: !userSsoId && !isHoanTien, export: true }}
				columns={columns}
				getData={getData}
				params={condition}
				Form={Form}
				formProps={{ idDotThu }}
				dependencies={[page, limit, kieuThanhToan, idDotThu, userSsoId, recPhanVung?.dataPartitionCode]}
				modelName='thu.giaodich'
				modelImportName='thu.giaodichimport'
				otherButtons={
					isHoanTien
						? [
								<Button
									icon={<CheckOutlined />}
									onClick={() => setVisibleAccept(true)}
									key='accept'
									type='primary'
									disabled={!selectedIds?.length}
									className='btn-success'
								>
									{intl.formatMessage({ id: 'thongtinthu.giaodich.hoantra' })} ({selectedIds?.length ?? 0})
								</Button>,
							]
						: !userSsoId
							? [
									<Button icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)} key='doi-soat'>
										{intl.formatMessage({ id: 'thongtinthu.giaodich.doisoatnganhang' })}
									</Button>,
								]
							: undefined
				}
				otherProps={{ rowKey: (rec: GiaoDich.IRecord) => rec.identityCode }}
				rowSelection={isHoanTien}
				detailRow={{
					getCheckboxProps: (rec: GiaoDich.IRecord) => ({ disabled: rec.status !== ETransactionStatus.PENDING }),
				}}
			>
				{!isHoanTien ? (
					<Space wrap style={{ marginBottom: 12 }}>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.thoigiangiaodichthanhcong' })}</span>
						<MyDateRangePicker value={filterDate as any} onChange={(val: any) => onChangeDate(val)} allowClear />
						<Segmented
							value={kieuThanhToan || '1'}
							onChange={(val) => setKieuThanhToan(val === '1' ? undefined : (val as ETransactionType))}
							options={[
								...[
									ETransactionType.DEPOSIT,
									ETransactionType.INTERNAL,
									ETransactionType.REFUND,
									ETransactionType.WITHDRAW,
								].map((item) => ({
									value: item,
									label: transactionType[item],
								})),
								{ value: '1', label: intl.formatMessage({ id: 'thongtinthu.giaodich.tatcagiaodich' }) },
							]}
						/>
					</Space>
				) : null}
			</TableBase>

			<ModalDoiSoatNganHang visible={visibleTraCuu} setVisible={setVisibleTraCuu} getData={getData} />

			<ConfirmHuyGiaoDich visible={visibleCancel} setVisible={setVisibleCancel} getData={getData} />

			<ModalAcceptRefund
				visible={visibleAccept}
				setVisible={setVisibleAccept}
				getData={() => {
					getData();
					setSelectedIds([]);
				}}
			/>

			<ModalThanhToanNganHang
				visible={visibleThanhToan}
				onOk={() => {
					getData();
					setVisibleThanhToan(false);
				}}
			/>

			<ModalGachNo visible={visibleGachNo} setVisible={setVisibleGachNo} getData={getData} />

			<ModalExpandable
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				okButtonProps={{ style: { display: 'none' } }}
				cancelText={intl.formatMessage({ id: 'global.button.dong' })}
				width={1100}
				title={`${intl.formatMessage({ id: 'thongtinthu.giaodich.thanhtoanphieuthu' })} ${
					recHoaDon?.identityCode ?? ''
				}`}
			>
				<ThongTinThanhToan getData={getData} />
			</ModalExpandable>
		</>
	);

	if (hideCard) return mainContent();
	return (
		<Card
			title={
				isHoanTien
					? intl.formatMessage(
							{ id: 'thongtinthu.giaodich.lichsugiaodich' },
							{ title: intl.formatMessage({ id: 'thongtinthu.giaodich.hoantrabtn' }) },
						)
					: intl.formatMessage({ id: 'thongtinthu.giaodich.lichsugiaodich' }, { title: '' })
			}
			extra={
				<>
					<SelectPhanVungCuaToi
						style={{ width: 200 }}
						value={recPhanVung?.dataPartitionCode}
						isSetRecord
						onChange={(val) => setPhanVung(danhSachPhanVung.find((item) => item.dataPartitionCode === val))}
						size='small'
					/>
				</>
			}
		>
			{mainContent()}
		</Card>
	);
};

export default GiaoDichPage;
