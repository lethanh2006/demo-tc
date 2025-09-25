import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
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
import { CloseOutlined, CopyOutlined, DollarOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import ReactToPrint from 'react-to-print';
import { useModel } from 'umi';
import ConfirmHuyGiaoDich from '../../GiaoDich/components/ConfirmHuy';
import ModalThanhToanNganHang from '../ThanhToanKTM/ModalThanhToanNganHang';
import PrintBienLai from './PrintBienLai';

const LichSuThanhToan = (props: { getData?: () => void }) => {
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel, loading, setRecord, record } = useModel('thu.giaodich');
	const { record: recDotThu, getByIdModel: getDotThu } = useModel('thu.dotthu');
	const [visibleCancel, setVisibleCancel] = useState<boolean>(false);
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);
	const [danhSach, setDanhSach] = useState<GiaoDich.IRecord[]>([]);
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
		recHoaDon?._id &&
		getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode }, undefined, undefined, false).then(
			(res) => setDanhSach(res),
		);

	useEffect(() => {
		getData();
		setRecord(undefined);
	}, [recHoaDon?._id]);

	const onDelete = (rec: GiaoDich.IRecord) => () => {
		setRecord(rec);
		setVisibleCancel(true);
	};

	const onPay = (tran: GiaoDich.IRecord) => async () => {
		// Get đợt thu trước khi hiển thị modal để lấy thông tin kênh thanh toán
		const idDotThuTran = tran.bill?.idDotThu || tran.idDotThu;
		if (recDotThu?._id !== idDotThuTran || (!!recDotThu.kenhThanhToanId && !recDotThu.kenhThanhToan?._id))
			await getDotThu(idDotThuTran);
		// Set record để hiển thị thông tin thanh toán
		setRecord(tran);
		setVisibleThanhToan(true);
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
			title: 'Trạng thái',
			dataIndex: 'status',
			width: 140,
			align: 'center',
			render: (val: ETransactionStatus) => (
				<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
			),
		},
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 140,
			render: (val: ETransactionPaymentType) => transactionPaymentLabel?.[val as ETransactionPaymentType] ?? '',
		},
		{
			title: 'Thực hiện',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Hoàn thành',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 120,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{ title: 'Người thực hiện', dataIndex: 'manualUserFullname', width: 120, filterType: 'string' },
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			fixed: 'right',
			render: (val, rec) =>
				rec.type === ETransactionType.DEPOSIT && rec.isManual ? (
					<ButtonExtend
						disabled={rec.status === ETransactionStatus.CANCEL}
						icon={<CloseOutlined />}
						tooltip='Hủy giao dịch'
						danger
						type='link'
						onClick={onDelete(rec)}
					/>
				) : rec.type === ETransactionType.DEPOSIT ? (
					<ButtonExtend
						disabled={rec.status !== ETransactionStatus.PENDING}
						icon={<DollarOutlined />}
						tooltip='Thanh toán KTM'
						className='btn-success'
						type='link'
						onClick={onPay(rec)}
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

			<ConfirmHuyGiaoDich
				visible={visibleCancel}
				setVisible={setVisibleCancel}
				getData={() => {
					getData();
					if (getGiaoDich) getGiaoDich();
				}}
			/>

			<ModalThanhToanNganHang
				visible={visibleThanhToan}
				onOk={() => {
					getData();
					setVisibleThanhToan(false);
				}}
			/>
		</>
	);
};

export default LichSuThanhToan;
