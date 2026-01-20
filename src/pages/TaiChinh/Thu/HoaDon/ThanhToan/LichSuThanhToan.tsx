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
import { CloseOutlined, DollarOutlined, PrinterOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useIntl, useModel } from 'umi';
import ConfirmHuyGiaoDich from '../../GiaoDich/components/ConfirmHuy';
import ModalThanhToanNganHang from '../ThanhToanKTM/ModalThanhToanNganHang';
import PrintBienLai from './PrintBienLai';

const LichSuThanhToan = (props: { getData?: () => void }) => {
	const intl = useIntl();
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel, loading, setRecord, record } = useModel('thu.giaodich');
	const { record: recDotThu, getByIdModel: getDotThu } = useModel('thu.dotthu');
	const [visibleCancel, setVisibleCancel] = useState<boolean>(false);
	const [visibleThanhToan, setVisibleThanhToan] = useState<boolean>(false);
	const [danhSach, setDanhSach] = useState<GiaoDich.IRecord[]>([]);
	const { getData: getGiaoDich } = props;
	const contentRef = useRef(null);

	const handlePrintBienLai = useReactToPrint({ contentRef });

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
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.magd' }),
			dataIndex: 'identityCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.phanloai' }),
			dataIndex: 'type',
			align: 'center',
			width: 100,
			render: (val: ETransactionType) => val && <Tag color={colorTransactionType[val]}>{transactionType[val]}</Tag>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.sotien' }),
			dataIndex: 'amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.trangthai' }),
			dataIndex: 'status',
			width: 140,
			align: 'center',
			render: (val: ETransactionStatus) => (
				<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.hinhthuc' }),
			dataIndex: 'paymentType',
			width: 140,
			render: (val: ETransactionPaymentType) => transactionPaymentLabel?.[val as ETransactionPaymentType] ?? '',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.thuchien' }),
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.hoanthanh' }),
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			sortable: true,
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.ghichu' }),
			dataIndex: 'ghiChu',
			width: 120,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.nguoithuchien' }),
			dataIndex: 'manualUserFullname',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.thaotac' }),
			width: 60,
			align: 'center',
			fixed: 'right',
			render: (val, rec) =>
				rec.type === ETransactionType.DEPOSIT && rec.isManual ? (
					<ButtonExtend
						disabled={rec.status === ETransactionStatus.CANCEL}
						icon={<CloseOutlined />}
						tooltip={intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.huygd' })}
						danger
						type='link'
						onClick={onDelete(rec)}
					/>
				) : rec.type === ETransactionType.DEPOSIT ? (
					<ButtonExtend
						disabled={rec.status !== ETransactionStatus.PENDING}
						icon={<DollarOutlined />}
						tooltip={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.thanhtoanktm' })}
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
						selectedRowKeys: record?._id ? [record._id] : [],
						onChange: (selectedRowKeys: any[]) =>
							setRecord(danhSach.find((item) => item._id === selectedRowKeys?.at(-1))),
						columnWidth: 40,
						getCheckboxProps: (val: GiaoDich.IRecord) => ({
							disabled: val.paymentType !== ETransactionPaymentType.MANUAL,
						}),
					},
				}}
			>
				<ButtonExtend
					icon={<PrinterOutlined />}
					size='small'
					disabled={!record?._id}
					tooltip={intl.formatMessage({ id: 'thongtinthu.hoadon.lichsu.tooltipinbienlai' })}
					onClick={() => handlePrintBienLai()}
				>
					{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.inbienlai' })}
				</ButtonExtend>
			</TableStaticData>

			<PrintBienLai
				ref={contentRef}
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
