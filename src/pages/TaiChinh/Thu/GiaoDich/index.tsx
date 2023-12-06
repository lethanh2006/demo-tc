import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { ETransactionPaymentType, ETransactionSourceType, transactionPaymentLabel } from '@/services/TaiChinh/constant';
import { formatPhoneNumber, inputFormat } from '@/utils/utils';
import { Select } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const GiaoDichPage = (props: { idDotThu?: string }) => {
	const { idDotThu } = props;
	const { getModel, page, limit } = useModel('giaodich');
	const [kieuThanhToan, setKieuThanhToan] = useState<number>(1);

	const getData = () => {
		let condition: any = undefined;
		switch (kieuThanhToan) {
			case 1:
				condition = { idDotThu: idDotThu };
			case 2:
				condition = {
					idDotThu: idDotThu,
					fromAccount: ETransactionSourceType.EXTERNAL,
					toAccount: ETransactionSourceType.WALLET,
				};
				break;
			case 3:
				condition = {
					idDotThu: idDotThu,
					fromAccount: ETransactionSourceType.WALLET,
					toAccount: ETransactionSourceType.SYSTEM,
				};
				break;
			case 4:
				condition = {
					idDotThu: idDotThu,
					fromAccount: ETransactionSourceType.SYSTEM,
					toAccount: ETransactionSourceType.WALLET,
				};
				break;
		}

		return getModel(condition);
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
		// {
		// 	title: 'Email',
		// 	dataIndex: 'userEmail',
		// 	width: 100,
		// 	filterType: 'string',
		// },
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			width: 120,
			filterType: 'number',
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{ title: 'Người thực hiện', dataIndex: 'payerFullname', width: 150, filterType: 'string' },
		{
			title: 'Thời gian',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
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
	];

	return (
		<>
			<TableBase
				hideCard={!!props.idDotThu}
				buttons={{ create: false }}
				columns={columns}
				getData={getData}
				dependencies={[page, limit, kieuThanhToan, idDotThu]}
				modelName='giaodich'
				title='Lịch sử thanh toán'
				otherButtons={[
					<Select
						value={kieuThanhToan}
						onChange={(val) => setKieuThanhToan(val)}
						options={[
							{ value: 1, label: 'Tất cả giao dịch' },
							{ value: 2, label: 'Sinh viên nộp tiền' },
							{ value: 3, label: 'Thanh toán dịch vụ' },
							{ value: 4, label: 'Hoàn trả' },
						]}
						placeholder='Chọn giao dịch'
						style={{ width: 250 }}
						key='select'
					/>,
				]}
			/>
		</>
	);
};

export default GiaoDichPage;
