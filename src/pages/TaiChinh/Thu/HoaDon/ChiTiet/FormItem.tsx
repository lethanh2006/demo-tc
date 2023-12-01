import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Modal, Popconfirm, Row, Table } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormHoaDonChiTiet from './Form';

const FormItemHoaDonChiTiet = (props: {
	value?: HoaDon.IBillItem[];
	onChange?: (data: HoaDon.IBillItem[]) => void;
	isThanhToan?: boolean;
}) => {
	const { record, getModel } = useModel('thu.hoadon');
	const { value = record?.billItems ?? [], onChange, isThanhToan } = props;
	const { visibleForm, setVisibleForm, getAllModel, danhSach, deleteModel, postModel, selectedIds, setSelectedIds } =
		useModel('thu.hoadonchitiet');

	console.log('🚀 ~ file: FormItem.tsx:21 ~ selectedIds:', selectedIds);
	const getData = () => getAllModel(undefined, undefined, { billIdentityCode: record?._id });

	useEffect(() => {
		getData();
	}, [record?._id]);

	const onDelete = (index: number, rec: HoaDon.IBillItem) => {
		if (record?._id) {
			deleteModel(rec._id)
				.then(() => (getData(), getModel()))
				.catch((err) => console.log(err));
		} else {
			const data = [...value];
			data.splice(index, 1);
			if (onChange) onChange(data);
		}
	};

	const onAdd = (rec: HoaDon.IBillItem) => {
		if (record?._id) {
			postModel({
				...rec,
				billIdentityCode: record?.identityCode,
				amountDue: rec.quantity * rec.unitAmount,
				amountRemaining: rec.quantity * rec.unitAmount,
				amountPaid: 0,
				amountRefund: 0,
				status: EMaTrangThaiThanhToan.CHUA_THANH_TOAN,
			})
				.then(() => (getData(), getModel()))
				.catch((err) => console.log(err));
		} else {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const columns: IColumn<HoaDon.IBillItem & { index: number }>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'tenKhoanThu',
			width: 200,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'unitAmount',
			width: 80,
			align: 'center',
			render: (val) => val && inputFormat(val),
		},
		{ title: 'Số lượng', dataIndex: 'quantity', width: 60, align: 'center' },
		{
			title: 'Thành tiền',
			width: 80,
			align: 'center',
			render: (val, rec) => inputFormat(rec.quantity * rec.unitAmount),
		},
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			hide: !onChange,
			render: (val, rec) => (
				<Popconfirm title='Xác nhận xóa mục chi tiết này?' onConfirm={() => onDelete(rec.index - 1, rec)}>
					<ButtonExtend tooltip='Xóa' icon={<DeleteOutlined />} danger type='link' />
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
					data={record?._id ? danhSach : value}
					addStt
					size='small'
					otherProps={{
						summary: (data: HoaDon.IBillItem[]) => {
							let sum = 0;
							data.forEach(({ unitAmount, quantity }) => (sum += unitAmount * quantity));
							return (
								<Table.Summary fixed>
									<Table.Summary.Row>
										<Table.Summary.Cell index={0} colSpan={isThanhToan ? 5 : 4} align='center'>
											<b>Tổng cộng</b>
										</Table.Summary.Cell>
										<Table.Summary.Cell index={1} align='center'>
											<b>{inputFormat(sum)}</b>
										</Table.Summary.Cell>
										{!!onChange ? <Table.Summary.Cell index={2} /> : null}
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
