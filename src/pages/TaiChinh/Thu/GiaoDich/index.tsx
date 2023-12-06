import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	ETransactionSourceType,
	MapKeyTransactionPaymentType,
	MapKeyTransactionSourceType,
} from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { Select } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const GiaoDichPage = () => {
	const { getModel, page, limit, condition } = useModel('giaodich');
	const [transactionSourceType, setTransactionSourceType] = useState<ETransactionSourceType>();

	const getData = () => {
		getModel({ fromAccount: transactionSourceType });
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã TT',
			dataIndex: 'identityCode',
			width: 80,
			align: 'center',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'userFullname',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'SĐT',
			dataIndex: 'userPhone',
			width: 100,
			filterType: 'string',
		},
		{
			title: 'Email',
			dataIndex: 'userEmail',
			width: 100,
			filterType: 'string',
		},
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			width: 100,
			filterType: 'number',
			sortable: true,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Thời gian',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val, rec) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có dữ liệu'),
		},
		{ title: 'Người thực hiện', dataIndex: 'payerFullname', width: 120 },
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 120,
			filterType: 'select',
			filterData: Object.values(ETransactionPaymentType)?.map((val) => ({
				label: MapKeyTransactionPaymentType?.[val],
				value: val,
			})),
			render: (val: ETransactionPaymentType, rec) =>
				MapKeyTransactionPaymentType?.[val as ETransactionPaymentType] ?? '',
		},
	];

	return (
		<>
			<TableBase
				buttons={{ create: false }}
				columns={columns}
				getData={getData}
				dependencies={[page, limit, condition, transactionSourceType]}
				modelName='giaodich'
				title='Lịch sử thanh toán'
			>
				<div style={{ display: 'flex', gap: 8 }}>
					<div className='width-select-custom'>
						<Select
							value={transactionSourceType}
							onChange={(val) => setTransactionSourceType(val)}
							options={Object.values(ETransactionSourceType)?.map((val) => ({
								label: MapKeyTransactionSourceType?.[val],
								value: val,
							}))}
							optionFilterProp='label'
							placeholder='Chọn giao dịch'
							style={{ width: 250 }}
							allowClear
						/>
					</div>
				</div>
			</TableBase>
		</>
	);
};

export default GiaoDichPage;
