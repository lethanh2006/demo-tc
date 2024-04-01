import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	colorTransactionStatus,
	colorTransactionType,
	transactionPaymentLabel,
	transactionStatus,
	transactionType,
	ETransactionStatus,
	type ETransactionType,
} from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined } from '@ant-design/icons';
import { Modal, Tag } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const LichSuThanhToan = (props: { getData?: () => void }) => {
	const { record } = useModel('thu.hoadon');
	const { getAllModel, danhSach, loading, deleteModel } = useModel('thu.giaodich');
	const { getData: getGiaoDich } = props;

	const getData = () => record?._id && getAllModel(undefined, undefined, { billIdentityCode: record?.identityCode });

	useEffect(() => {
		getData();
	}, [record?._id]);

	const onDelete = (rec: GiaoDich.IRecord) => () => {
		if (rec._id && rec.paymentType === ETransactionPaymentType.MANUAL)
			Modal.confirm({
				title: 'Xóa giao dịch',
				content: (
					<>
						Xác nhận xóa giao dịch tạo lúc{' '}
						<b>{moment(rec.transactionDate || rec.createdAt).format('HH:mm DD/MM/YYYY')}</b>, số tiền giao dịch:{' '}
						<b>{inputFormat(rec.amount)} VND</b>, do <b>{rec.manualUserFullname}</b> thực hiện?
					</>
				),
				okButtonProps: { danger: true },
				okText: 'Xác nhận',
				onOk: () =>
					deleteModel(rec._id, () => {
						getData();
						if (getGiaoDich) getGiaoDich();
					}),
				width: 600,
			});
	};

	const columns: IColumn<GiaoDich.IRecord>[] = [
		{
			title: 'Phân loại',
			dataIndex: 'type',
			align: 'center',
			width: 100,
			render: (val: ETransactionType) => val && <Tag color={colorTransactionType[val]}>{transactionType[val]}</Tag>,
		},
		{
			title: 'Số tiền',
			dataIndex: 'amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 140,
			render: (val: ETransactionPaymentType, rec) => transactionPaymentLabel?.[val as ETransactionPaymentType] ?? '',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			width: 140,
			align: 'center',
			render: (val: ETransactionStatus) => (
				<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
			),
		},
		{ title: 'Người thực hiện', dataIndex: 'manualUserFullname', width: 120, filterType: 'string' },
		{
			title: 'Thời gian',
			align: 'center',
			dataIndex: 'createdAt',
			width: 120,
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec.paymentType !== ETransactionPaymentType.MANUAL || rec.status === ETransactionStatus.CANCEL}
						icon={<CloseOutlined />}
						tooltip='Xóa'
						danger
						type='link'
						onClick={onDelete(rec)}
					/>
				</>
			),
		},
	];

	return <TableStaticData columns={columns} data={danhSach} addStt size='small' loading={loading} hasTotal />;
};

export default LichSuThanhToan;
