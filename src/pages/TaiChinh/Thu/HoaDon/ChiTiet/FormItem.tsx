import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Modal, Popconfirm, Row, Table, Tag } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormHoaDonChiTiet from './Form';

const FormItemHoaDonChiTiet = (props: {
	value?: HoaDon.IBillItem[];
	onChange?: (data: HoaDon.IBillItem[]) => void;
	isThanhToan?: boolean;
}) => {
	const { record: recHoaDon, getModel: getBills } = useModel('thu.hoadon');
	const {
		visibleForm,
		setVisibleForm,
		getAllModel,
		danhSach,
		deleteModel,
		postModel,
		selectedIds,
		setSelectedIds,
		loading,
	} = useModel('thu.hoadonchitiet');
	const { value = [], onChange, isThanhToan } = props;

	const getBillItems = () =>
		recHoaDon?.identityCode && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	useEffect(() => {
		getBillItems();
	}, [recHoaDon?._id]);

	const onDelete = (index: number, rec: HoaDon.IBillItem) => {
		if (recHoaDon?._id) {
			deleteModel(rec._id, () => {
				getBillItems();
				getBills();
			})
				.then()
				.catch((err) => console.log(err));
		} else {
			const data = [...value];
			data.splice(index, 1);
			if (onChange) onChange(data);
		}
	};

	const onAdd = (rec: HoaDon.IBillItem) => {
		const dataHoaDon = {
			...rec,
			billIdentityCode: recHoaDon?.identityCode,
			amountDue: rec.quantity * rec.unitAmount * rec.heSo,
			amountRemaining: rec.quantity * rec.unitAmount * rec.heSo,
			amountPaid: 0,
			amountRefund: 0,
			status: EMaTrangThaiThanhToan.CHUA_THANH_TOAN,
		};
		if (recHoaDon?.identityCode) {
			postModel(dataHoaDon, () => {
				getBillItems();
				getBills();
			})
				.then()
				.catch((err) => console.log(err));
		} else {
			const data = [...value, dataHoaDon];
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const columns: IColumn<HoaDon.IBillItem & { index: number }>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'ten',
			width: 180,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'unitAmount',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(val)} VND${rec.unitLabel ? `/${rec.unitLabel}` : ''}`,
		},
		{ title: 'Hệ số', dataIndex: 'heSo', width: 50, align: 'center' },
		{ title: 'SL', dataIndex: 'quantity', width: 50, align: 'center' },
		{
			title: 'Thành tiền',
			dataIndex: 'amountDue',
			width: 100,
			align: 'right',
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Ưu đãi',
			dataIndex: 'amountDiscount',
			align: 'right',
			width: 100,
			render: (val) => `${inputFormat(val)} VND`,
			hide: !isThanhToan,
		},
		{
			title: 'Đã nộp',
			dataIndex: 'amountPaid',
			align: 'right',
			width: 100,
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			align: 'center',
			width: 120,
			render: (val: EMaTrangThaiThanhToan) =>
				val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
			// hide: !isThanhToan,
		},
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			hide: !onChange,
			render: (val, rec) => (
				<Popconfirm
					title='Xác nhận đóng mục chi tiết này?'
					onConfirm={() => onDelete(rec.index - 1, rec)}
					disabled={rec.status === EMaTrangThaiThanhToan.DONG}
				>
					<ButtonExtend
						tooltip='Đóng'
						icon={<CloseOutlined />}
						danger
						type='link'
						disabled={rec.status === EMaTrangThaiThanhToan.DONG}
					/>
				</Popconfirm>
			),
		},
	];

	return (
		<Row gutter={[12, 0]}>
			{!!onChange ? (
				<Col span={24}>
					<ButtonExtend size='small' type='primary' icon={<PlusOutlined />} onClick={() => setVisibleForm(true)}>
						Thêm mới
					</ButtonExtend>
				</Col>
			) : null}

			<Col span={24}>
				<TableStaticData
					columns={columns}
					data={recHoaDon?._id ? danhSach : value}
					addStt
					loading={loading}
					size='small'
					otherProps={{
						summary: (data: HoaDon.IBillItem[]) => {
							const sumDue = _.sumBy(data, (item) => item.amountDue);
							const sumDiscount = _.sumBy(data, (item) => item.amountDiscount);
							const sumPaid = _.sumBy(data, (item) => item.amountPaid);
							return (
								<Table.Summary fixed>
									<Table.Summary.Row>
										<Table.Summary.Cell index={0} colSpan={isThanhToan ? 6 : 5} align='center'>
											<b>Tổng cộng</b>
										</Table.Summary.Cell>
										<Table.Summary.Cell index={1} align='right'>
											<b>{inputFormat(sumDue)} VND</b>
										</Table.Summary.Cell>
										{isThanhToan ? (
											<Table.Summary.Cell index={2} align='right'>
												<b>{inputFormat(sumDiscount)} VND</b>
											</Table.Summary.Cell>
										) : null}
										<Table.Summary.Cell index={3} align='right'>
											<b>{inputFormat(sumPaid)} VND</b>
										</Table.Summary.Cell>
										<Table.Summary.Cell index={4} colSpan={isThanhToan ? 1 : 2} />
									</Table.Summary.Row>
								</Table.Summary>
							);
						},
						rowKey: (rec: HoaDon.IBillItem) => rec._id,
						rowSelection: isThanhToan
							? {
									type: 'checkbox',
									selectedRowKeys: selectedIds ?? [],
									preserveSelectedRowKeys: true,
									onChange: (selectedRowKeys: string[]) => setSelectedIds(selectedRowKeys),
									getCheckboxProps: (rec: HoaDon.IBillItem) => ({
										disabled: ![
											EMaTrangThaiThanhToan.CHUA_THANH_TOAN,
											EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU,
										].includes(rec.status),
									}),
									columnWidth: 40,
							  }
							: null,
					}}
				/>
			</Col>

			<Modal
				visible={visibleForm}
				onCancel={() => setVisibleForm(false)}
				footer={null}
				title='Thêm mới'
				width={600}
				maskClosable={false}
			>
				<FormHoaDonChiTiet onOk={onAdd} />
			</Modal>
		</Row>
	);
};

export default FormItemHoaDonChiTiet;
