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
import { ExportOutlined } from '@ant-design/icons';
import { Button, Segmented, Space, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const GiaoDichPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, filters, setFilters } = useModel('thu.giaodich');
	const [kieuThanhToan, setKieuThanhToan] = useState<number>(1);
	const [visibleExport, setVisibleExport] = useState(false);
	const { idDotThu } = props;

	const getData = () => {
		let condition: any = undefined;
		switch (kieuThanhToan) {
			case 2:
				condition = { fromAccount: ETransactionSourceType.EXTERNAL, toAccount: ETransactionSourceType.WALLET };
				break;
			case 3:
				condition = { fromAccount: ETransactionSourceType.WALLET, toAccount: ETransactionSourceType.SYSTEM };
				break;
			case 4:
				condition = { fromAccount: ETransactionSourceType.SYSTEM, toAccount: ETransactionSourceType.WALLET };
				break;
		}

		return getModel({ ...condition, idDotThu }, filters);
	};

	const onChangeDate = (val: any) => {
		const filter: TFilter<GiaoDich.IRecord>[] = [];
		filter.push({
			active: true,
			field: 'transactionDate',
			values: [val[0]],
			operator: EOperatorType.GREAT_EQUAL,
		});
		filter.push({
			active: true,
			field: 'transactionDate',
			values: [val[1]],
			operator: EOperatorType.LESS_EQUAL,
		});
		setFilters(filter);
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã TT',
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
		{ title: 'Chuyên viên thực hiện', dataIndex: 'manualUserFullname', width: 150, filterType: 'string' },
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
				]}
			>
				<div style={{ marginBottom: 12 }}>
					<Space wrap>
						Thời gian giao dịch thành công: <MyDateRangePicker onChange={(val: any) => onChangeDate(val)} />
						<Segmented
							value={kieuThanhToan}
							onChange={(val) => setKieuThanhToan(+val)}
							options={[
								{ value: 1, label: 'Tất cả giao dịch' },
								{ value: 2, label: 'Nộp tiền' },
								{ value: 3, label: 'Thanh toán' },
								{ value: 4, label: 'Hoàn trả' },
							]}
							key='select'
						/>
					</Space>
				</div>
			</TableBase>

			<ModalExport
				visible={visibleExport}
				modelName='thu.giaodich'
				onCancel={() => setVisibleExport(false)}
				fileName='Danh sách giao dịch'
				filters={[filters]}
				condition={
					kieuThanhToan === 2
						? { fromAccount: ETransactionSourceType.EXTERNAL, toAccount: ETransactionSourceType.WALLET }
						: kieuThanhToan === 3
						? { fromAccount: ETransactionSourceType.WALLET, toAccount: ETransactionSourceType.SYSTEM }
						: kieuThanhToan === 4
						? { fromAccount: ETransactionSourceType.SYSTEM, toAccount: ETransactionSourceType.WALLET }
						: undefined
				}
			/>
		</>
	);
};

export default GiaoDichPage;
