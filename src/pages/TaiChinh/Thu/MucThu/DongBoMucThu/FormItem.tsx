import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { InputNumber, Modal, Popconfirm } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormItem from '../components/Form';

const FormItemDongBoMucThu = (props: { value?: MucThu.IRecord[]; onChange?: (data: MucThu.IRecord[]) => void }) => {
	const { loading } = useModel('thu.mucthu');
	const { value, onChange } = props;
	const [viewMucThuDongDo, setViewMucThuDongDo] = useState<boolean>(false);

	const onDelete = (index: number) => {
		const data = [...(value ?? [])];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: MucThu.IRecord) => {
		const data = [...(value ?? []), rec];
		if (onChange) onChange(data);
		setViewMucThuDongDo(false);
	};

	const onChangeAmount = (index: number, amount: number) => {
		const data = [...(value ?? [])];
		if (data.length && index >= 0 && index < data.length && onChange) {
			data[index].unitAmount = amount;
			onChange(data);
		}
	};

	const columns: IColumn<MucThu.IRecord & { index: number }>[] = [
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
			width: 150,
			render: (val, rec) => (
				<InputNumber
					placeholder='Nhập mức thu'
					min={0}
					style={{ width: '100%' }}
					formatter={inputFormat}
					parser={inputParse}
					addonAfter='VND'
					value={value?.[rec.index - 1].unitAmount}
					onChange={(amount) => onChangeAmount(rec.index - 1, amount ?? 0)}
				/>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popconfirm
					onConfirm={() => onDelete(rec.index - 1)}
					title='Bạn có chắc chắn muốn xóa mức thu này?'
					placement='topLeft'
				>
					<ButtonExtend tooltip='Xóa' type='link' danger icon={<DeleteOutlined />} />
				</Popconfirm>
			),
		},
	];

	return (
		<>
			<div className='fw500' style={{ marginBottom: 8 }}>
				Danh sách mức thu
			</div>

			<TableStaticData loading={loading} columns={columns} data={value ?? []} addStt size='small' hasTotal>
				<ButtonExtend icon={<PlusCircleOutlined />} onClick={() => setViewMucThuDongDo(true)}>
					Thêm mới
				</ButtonExtend>
			</TableStaticData>

			<Modal
				visible={viewMucThuDongDo}
				onCancel={() => setViewMucThuDongDo(false)}
				footer={null}
				title='Thêm mới'
				width={600}
				maskClosable={false}
			>
				<FormItem onOk={onAdd} isDongBo visible={viewMucThuDongDo} setVisible={setViewMucThuDongDo} />
			</Modal>
		</>
	);
};

export default FormItemDongBoMucThu;
