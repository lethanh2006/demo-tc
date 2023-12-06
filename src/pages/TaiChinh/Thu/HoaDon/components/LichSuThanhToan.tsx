import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { transactionPaymentType, type ETransactionPaymentType } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const LichSuThanhToan = () => {
	const { record } = useModel('thu.hoadon');
	const { getAllModel, danhSach } = useModel('giaodich');

	const getData = () => record?._id && getAllModel(undefined, undefined, { identityCode: record?.identityCode });

	useEffect(() => {
		getData();
	}, [record?._id]);

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			width: 100,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Thời gian',
			dataIndex: 'transactionDate',
			width: 100,
			render: (val, rec) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có dữ liệu'),
		},
		{ title: 'Người thực hiện', dataIndex: 'payerFullname', width: 120 },
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 120,
			render: (val: ETransactionPaymentType, rec) => transactionPaymentType?.[val as ETransactionPaymentType] ?? '',
		},
	];

	return <TableStaticData columns={columns} data={danhSach} addStt size='small' />;
};

export default LichSuThanhToan;
