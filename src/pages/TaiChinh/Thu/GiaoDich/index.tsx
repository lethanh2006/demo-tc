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
	ETransactionType,
	colorTransactionStatus,
	colorTransactionType,
	transactionPaymentLabel,
	transactionStatus,
	transactionType,
} from '@/services/TaiChinh/constant';
import { formatPhoneNumber, inputFormat } from '@/utils/utils';
import { BankOutlined, CloseOutlined } from '@ant-design/icons';
import { Button, Segmented, Space, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import ConfirmHuyGiaoDich from './components/ConfirmHuy';
import ModalDoiSoatNganHang from './components/ModalDoiSoatNganHang';

const GiaoDichPage = (props: { idDotThu?: string; userSsoId?: string; hideCard?: boolean }) => {
	const { getModel, page, limit, filters, setFilters, setRecord } = useModel('thu.giaodich');
	const [visibleTraCuu, setVisibleTraCuu] = useState<boolean>(false);
	const [kieuThanhToan, setKieuThanhToan] = useState<ETransactionType | undefined>(ETransactionType.DEPOSIT);
	const [visibleCancel, setVisibleCancel] = useState<boolean>(false);
	const { idDotThu, userSsoId, hideCard } = props;
	const filterDate = filters?.find(
		(item) => item.field === 'transactionDate' && item.operator === EOperatorType.BETWEEN,
	)?.values;

	const getData = () => getModel({ type: kieuThanhToan, idDotThu, userSsoId });

	const onChangeDate = (val: any) => {
		const temp: TFilter<GiaoDich.IRecord>[] = [...(filters ?? [])].filter((item) => item.field !== 'transactionDate');
		if (Array.isArray(val) && val.length === 2)
			temp.push({
				active: true,
				field: 'transactionDate',
				values: [moment(val[0]).startOf('d').toISOString(), moment(val[1]).endOf('d').toISOString()],
				operator: EOperatorType.BETWEEN,
			});
		setFilters(temp);
	};

	const onDelete = (rec: GiaoDich.IRecord) => () => {
		setRecord(rec);
		setVisibleCancel(true);
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã GD',
			dataIndex: 'identityCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
			hide: !!userSsoId,
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
			hide: !!userSsoId,
		},
		{
			title: 'SĐT',
			dataIndex: 'userPhone',
			width: 120,
			filterType: 'string',
			render: (val) => val && formatPhoneNumber(val),
			hide: !!userSsoId,
		},
		{
			title: 'Nội dung',
			dataIndex: 'name',
			width: 220,
			filterType: 'string',
		},
		{
			title: 'Phân loại',
			dataIndex: 'type',
			align: 'center',
			width: 100,
			render: (val: ETransactionType) => val && <Tag color={colorTransactionType[val]}>{transactionType[val]}</Tag>,
			hide: !!kieuThanhToan,
		},
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			width: 120,
			filterType: 'number',
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 120,
			filterType: 'select',
			filterData: Object.values(ETransactionPaymentType)?.map((val) => ({
				label: transactionPaymentLabel[val],
				value: val,
			})),
			render: (val: ETransactionPaymentType) => transactionPaymentLabel[val] ?? '',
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
		},
		{ title: 'Người thực hiện', dataIndex: 'manualUserFullname', width: 120, filterType: 'string' },
		{
			title: 'Thực hiện',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Hoàn thành',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 120,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			fixed: 'right',
			render: (val, rec) =>
				rec.paymentType === ETransactionPaymentType.MANUAL ? (
					<ButtonExtend
						disabled={rec.status === ETransactionStatus.CANCEL}
						icon={<CloseOutlined />}
						tooltip='Hủy giao dịch'
						danger
						type='link'
						onClick={onDelete(rec)}
					/>
				) : null,
			hide: !!kieuThanhToan && kieuThanhToan !== ETransactionType.DEPOSIT,
		},
	];

	return (
		<>
			<TableBase
				hideCard={hideCard}
				buttons={{ create: false, import: !userSsoId, export: true }}
				columns={columns}
				getData={getData}
				params={{ type: kieuThanhToan, idDotThu, userSsoId }}
				dependencies={[page, limit, kieuThanhToan, idDotThu, userSsoId]}
				modelName='thu.giaodich'
				modelImportName='thu.giaodichimport'
				title='Lịch sử giao dịch'
				otherButtons={
					!userSsoId
						? [
								<Button icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)} key='doi-soat'>
									Đối soát ngân hàng
								</Button>,
						  ]
						: undefined
				}
			>
				<Space wrap style={{ marginBottom: 12 }}>
					<span>Thời gian giao dịch thành công</span>
					<MyDateRangePicker value={filterDate as any} onChange={(val: any) => onChangeDate(val)} allowClear />
					<Segmented
						value={kieuThanhToan || '1'}
						onChange={(val) => setKieuThanhToan(val === '1' ? undefined : (val as ETransactionType))}
						options={[
							...[ETransactionType.DEPOSIT, ETransactionType.INTERNAL, ETransactionType.REFUND].map((item) => ({
								value: item,
								label: transactionType[item],
							})),
							{ value: '1', label: 'Tất cả giao dịch' },
						]}
					/>
				</Space>
			</TableBase>

			<ModalDoiSoatNganHang visible={visibleTraCuu} setVisible={setVisibleTraCuu} />

			<ConfirmHuyGiaoDich visible={visibleCancel} setVisible={setVisibleCancel} getData={getData} />
		</>
	);
};

export default GiaoDichPage;
