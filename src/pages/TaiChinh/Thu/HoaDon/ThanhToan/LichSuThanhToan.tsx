import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import {
	ETransactionPaymentType,
	ETransactionStatus,
	colorTransactionStatus,
	colorTransactionType,
	transactionPaymentLabel,
	transactionStatus,
	transactionType,
	type ETransactionType,
} from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, CopyOutlined } from '@ant-design/icons';
import { Modal, Tag } from 'antd';
import moment from 'moment';
import { useCallback, useEffect, useRef } from 'react';
import ReactToPrint from 'react-to-print';
import { useModel } from 'umi';
import PrintBienLai from './PrintBienLai';

const LichSuThanhToan = (props: { getData?: () => void }) => {
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel, danhSach, loading, deleteModel, setRecord, record } = useModel('thu.giaodich');
	const { getData: getGiaoDich } = props;
	const componentRef = useRef(null);

	const reactToPrintContent = useCallback(() => componentRef.current, [componentRef.current]);

	const reactToPrintTrigger = useCallback(
		() => (
			<ButtonExtend
				icon={<CopyOutlined />}
				size='small'
				disabled={!record?._id}
				tooltip='In biên lai giao dịch do chuyên viên cập nhật'
			>
				In biên lai
			</ButtonExtend>
		),
		[record?._id],
	);

	const getData = () =>
		recHoaDon?._id && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	useEffect(() => {
		getData();
		setRecord(undefined);
	}, [recHoaDon?._id]);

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
			title: 'Mã GD',
			dataIndex: 'identityCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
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
			render: (val: ETransactionPaymentType) => transactionPaymentLabel?.[val as ETransactionPaymentType] ?? '',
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
			title: 'Thực hiện',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Hoàn thành',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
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
		},
	];

	return (
		<>
			<TableStaticData
				columns={columns}
				data={danhSach}
				addStt
				size='small'
				loading={loading}
				hasTotal
				otherProps={{
					rowKey: (rec: GiaoDich.IRecord) => rec._id,
					rowSelection: {
						type: 'radio',
						selectedRowKeys: [record?._id],
						onChange: (selectedRowKeys: any[]) =>
							setRecord(danhSach.find((item) => item._id === selectedRowKeys?.at(-1))),
						columnWidth: 40,
						getCheckboxProps: (val: GiaoDich.IRecord) => ({
							disabled: val.paymentType !== ETransactionPaymentType.MANUAL,
						}),
					},
				}}
			>
				<ReactToPrint
					content={reactToPrintContent}
					documentTitle='Biên lai thanh toán'
					trigger={reactToPrintTrigger}
					removeAfterPrint
				/>
			</TableStaticData>

			<PrintBienLai
				ref={componentRef}
				dataHienThi={[{ _id: '1', ten: recHoaDon?.name, amountDue: record?.amount ?? 0 }]}
				transactionDate={record?.transactionDate || record?.createdAt}
				topupAmount={record?.amount ?? 0}
			/>
		</>
	);
};

export default LichSuThanhToan;
