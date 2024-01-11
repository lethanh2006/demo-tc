import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import TableBase from '@/components/Table';
import ModalExport from '@/components/Table/Export';
import { EOperatorType } from '@/components/Table/constant';
import type { IColumn, TFilter } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	ETransactionSourceType,
	ETransactionStatus,
	colorTransactionStatus,
	transactionPaymentLabel,
	transactionStatus,
} from '@/services/TaiChinh/constant';
import { formatPhoneNumber, inputFormat } from '@/utils/utils';
import { BankOutlined, ExportOutlined } from '@ant-design/icons';
import { Button, Segmented, Space, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import ModalDoiSoatNganHang from './components/ModalDoiSoatNganHang';

const GiaoDichPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, filters, setFilters } = useModel('thu.giaodich');
	const [visibleTraCuu, setVisibleTraCuu] = useState<boolean>(false);
	const [kieuThanhToan, setKieuThanhToan] = useState<number>(2);
	const [visibleExport, setVisibleExport] = useState(false);
	const { idDotThu } = props;
	const cond =
		kieuThanhToan === 2
			? { fromAccount: ETransactionSourceType.EXTERNAL, toAccount: ETransactionSourceType.WALLET }
			: kieuThanhToan === 3
			? { fromAccount: ETransactionSourceType.WALLET, toAccount: ETransactionSourceType.SYSTEM }
			: kieuThanhToan === 4
			? { fromAccount: ETransactionSourceType.SYSTEM, toAccount: ETransactionSourceType.WALLET }
			: undefined;
	const filterDate = filters?.find(
		(item) => item.field === 'transactionDate' && item.operator === EOperatorType.BETWEEN,
	)?.values;

	const getData = () => getModel({ ...cond, idDotThu });

	const onChangeDate = (val: any) => {
		const temp: TFilter<GiaoDich.IRecord>[] = [...(filters ?? [])].filter((item) => item.field !== 'transactionDate');
		if (Array.isArray(val) && val.length === 2)
			temp.push({
				active: true,
				field: 'transactionDate',
				values: [moment(val[0]).startOf('d').toISOString(), moment(val[0]).endOf('d').toISOString()],
				operator: EOperatorType.BETWEEN,
			});
		setFilters(temp);
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã TT',
			dataIndex: 'identityCode',
			width: 100,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 100,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'userFullname',
			width: 170,
			filterType: 'string',
		},
		{
			title: 'SĐT',
			dataIndex: 'userPhone',
			width: 120,
			filterType: 'string',
			render: (val) => val && formatPhoneNumber(val),
		},
		{
			title: 'Nội dung',
			dataIndex: 'name',
			width: 180,
			filterType: 'string',
		},
		{
			title: 'Loại giao dịch',
			align: 'center',
			width: 100,
			render: (val, rec) => {
				switch ((rec.fromAccount, rec.toAccount)) {
					case (ETransactionSourceType.EXTERNAL, ETransactionSourceType.WALLET):
						return <Tag color='green'>Nộp tiền</Tag>;
					case (ETransactionSourceType.WALLET, ETransactionSourceType.SYSTEM):
						return <Tag color='orange'>Thanh toán</Tag>;
					case (ETransactionSourceType.SYSTEM, ETransactionSourceType.WALLET):
						return <Tag color='purple'>Hoàn trả</Tag>;
					default:
						return null;
				}
			},
			hide: kieuThanhToan !== 1,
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
			title: 'Thời gian thực hiện',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Thời gian hoàn thành',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
	];

	return (
		<>
			<TableBase
				hideCard={!!props.idDotThu}
				buttons={{ create: false }}
				columns={columns}
				getData={getData}
				dependencies={[page, limit, kieuThanhToan, idDotThu]}
				modelName='thu.giaodich'
				title='Lịch sử giao dịch'
				otherButtons={[
					<Button icon={<ExportOutlined />} onClick={() => setVisibleExport(true)} key='import'>
						Xuất dữ liệu
					</Button>,
					<Button icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)} key='doi-soat'>
						Đối soát ngân hàng
					</Button>,
				]}
			>
				<Space wrap style={{ marginBottom: 12 }}>
					<span>Thời gian giao dịch thành công</span>
					<MyDateRangePicker value={filterDate as any} onChange={(val: any) => onChangeDate(val)} allowClear />
					<Segmented
						value={kieuThanhToan}
						onChange={(val) => setKieuThanhToan(+val)}
						options={[
							{ value: 2, label: 'Nộp tiền' },
							{ value: 3, label: 'Thanh toán' },
							{ value: 4, label: 'Hoàn trả' },
							{ value: 1, label: 'Tất cả giao dịch' },
						]}
					/>
				</Space>
			</TableBase>

			<ModalExport
				visible={visibleExport}
				modelName='thu.giaodich'
				onCancel={() => setVisibleExport(false)}
				fileName='Danh sách giao dịch'
				filters={filters}
				condition={cond}
			/>

			<ModalDoiSoatNganHang visible={visibleTraCuu} setVisible={setVisibleTraCuu} />
		</>
	);
};

export default GiaoDichPage;
