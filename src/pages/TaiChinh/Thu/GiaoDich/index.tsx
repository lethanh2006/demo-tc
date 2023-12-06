import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { ETransactionPaymentType, ETransactionSourceType, transactionPaymentType } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { Select } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const GiaoDichPage = () => {
	const { getModel, page, limit, condition, setCondition } = useModel('giaodich');
	const [kieuThanhToan, setKieuThanhToan] = useState<number>(1);

	const getData = () => {
		switch (kieuThanhToan) {
			case 1:
				setCondition(undefined);
				break;
			case 2:
				setCondition({ fromAccount: ETransactionSourceType.EXTERNAL, toAccount: ETransactionSourceType.WALLET });
				break;
			case 3:
				setCondition({ fromAccount: ETransactionSourceType.WALLET, toAccount: ETransactionSourceType.UNIVERSITY });
				break;
			case 4:
				setCondition({ fromAccount: ETransactionSourceType.UNIVERSITY, toAccount: ETransactionSourceType.WALLET });
				break;
			default:
				return null;
		}

		return getModel(condition);
	};

	useEffect(() => {
		getData();
	}, [kieuThanhToan]);

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Mã TT',
			dataIndex: 'identityCode',
			width: 80,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 80,
			align: 'center',
			filterType: 'string',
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
		// {
		// 	title: 'Email',
		// 	dataIndex: 'userEmail',
		// 	width: 100,
		// 	filterType: 'string',
		// },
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
				label: transactionPaymentType?.[val],
				value: val,
			})),
			render: (val: ETransactionPaymentType, rec) => transactionPaymentType?.[val as ETransactionPaymentType] ?? '',
		},
	];

	return (
		<>
			<TableBase
				buttons={{ create: false }}
				columns={columns}
				getData={getData}
				dependencies={[page, limit, condition]}
				modelName='giaodich'
				title='Lịch sử thanh toán'
			>
				<Select
					value={kieuThanhToan}
					onChange={(val) => setKieuThanhToan(val)}
					options={[
						{ value: 1, label: 'Tất cả giao dịch' },
						{ value: 2, label: 'Sinh viên nộp tiền' },
						{ value: 3, label: 'Thanh toán dịch vụ' },
						{ value: 4, label: 'Hoàn trả' },
					]}
					optionFilterProp='label'
					placeholder='Chọn giao dịch'
					style={{ width: 250 }}
				/>
			</TableBase>
		</>
	);
};

export default GiaoDichPage;
