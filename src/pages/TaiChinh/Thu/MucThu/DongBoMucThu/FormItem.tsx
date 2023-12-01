import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Form, InputNumber, Modal, Popconfirm, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItem from '../components/Form';

const FormItemDongBoMucThu = (props: { value?: MucThu.Record[]; onChange?: (data: MucThu.Record[]) => void }) => {
	const { danhSach, loading } = useModel('thu.mucthu');
	const { value = danhSach ?? [], onChange } = props;
	const [viewMucThuDongDo, setViewMucThuDongDo] = useState<boolean>(false);
	const [dataValue, setDataValue] = useState(value);

	useEffect(() => {
		setDataValue(danhSach ?? []);
	});

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};
	const onAdd = (rec: MucThu.Record) => {
		const data = [...value, rec];
		if (onChange) onChange(data);
		setViewMucThuDongDo(false);
	};

	const columns: IColumn<MucThu.Record & { index: number }>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			align: 'center',
			width: 100,
		},
		{
			title: 'Tên mức thu',
			dataIndex: 'name',
			width: 200,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'maKhoanThu',
			width: 150,
			render: (val, rec) => rec.khoanThu?.name ?? val,
		},
		{
			title: 'Mức thu',
			dataIndex: 'unitAmount',
			width: 180,
			render: (val, rec) => (
				<Form.Item
					initialValue={rec.unitAmount}
					name={['unitAmount', rec.index - 1]}
					rules={[...rules.required]}
					noStyle
				>
					<InputNumber
						placeholder='Nhập mức thu'
						min={0}
						style={{ width: '100%' }}
						formatter={inputFormat}
						parser={inputParse}
						addonAfter='VND'
					/>
				</Form.Item>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => onDelete(rec.index - 1)}
							title='Bạn có chắc chắn muốn xóa mức thu này?'
							placement='topLeft'
						>
							<Button type='link' danger icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<>
			<div className='fw500' style={{ marginBottom: 12 }}>
				Danh sách khoản thu
			</div>
			<ButtonExtend size='small' type='primary' icon={<PlusOutlined />} onClick={() => setViewMucThuDongDo(true)}>
				Thêm mới
			</ButtonExtend>
			<TableStaticData
				loading={loading}
				columns={columns}
				data={dataValue ?? []}
				addStt
				size='small'
				otherProps={{ page: true }}
				hasTotal
			/>
			<Modal
				visible={viewMucThuDongDo}
				onCancel={() => setViewMucThuDongDo(false)}
				footer={null}
				title='Thêm mới'
				width={600}
				maskClosable={false}
			>
				<FormItem onOk={onAdd} isDongBo setViewMucThuDongDo={setViewMucThuDongDo} />
			</Modal>
		</>
	);
};

export default FormItemDongBoMucThu;
