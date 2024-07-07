import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Input, InputNumber, Modal } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormItem from '../components/Form';

const FormItemDongBoMucThu = (props: { value?: MucThu.IRecord[]; onChange?: (data: MucThu.IRecord[]) => void }) => {
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { loading } = useModel('thu.mucthu');
	const { value = [], onChange } = props;
	const [viewMucThuDongDo, setViewMucThuDongDo] = useState<boolean>(false);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: MucThu.IRecord) => {
		const data = [...value, rec];
		if (onChange) onChange(data);
		setViewMucThuDongDo(false);
	};

	const onChangeAmount = (index: number, amount: number) => {
		const data = [...value];
		if (data.length && index >= 0 && index < data.length && onChange) {
			data[index].unitAmount = amount;
			onChange(data);
		}
	};

	const onChangeMa = (index: number, ma: string) => {
		const data = [...value];
		if (data.length && index >= 0 && index < data.length && onChange) {
			data[index].ma = ma;
			onChange(data);
		}
	};

	const columns: IColumn<MucThu.IRecord & { index: number }>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 120,
			render: (val, rec) => {
				const removeFirstTwoNumbers = (str: any) => {
					return /^\d{2}_/.test(str) ? str.substring(3) : /^\d{2}/.test(str) ? str.substring(2) : str;
				};
				return (
					<Input
						placeholder='Nhập mã'
						style={{ width: '100%' }}
						prefix={`${recNamHoc?.ma.slice(-2)}_`}
						value={removeFirstTwoNumbers(value?.[rec.index - 1].ma)}
						onChange={(ma: any) => onChangeMa(rec.index - 1, ma?.target?.value)}
					/>
				);
			},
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
				<ButtonExtend
					tooltip='Xóa'
					type='link'
					onClick={() => onDelete(rec.index - 1)}
					danger
					icon={<DeleteOutlined />}
				/>
			),
		},
	];

	return (
		<>
			<div className='fw500' style={{ marginBottom: 8 }}>
				Danh sách mức thu
			</div>
			<TableStaticData loading={loading} columns={columns} data={value ?? []} addStt size='small' hasTotal>
				<ButtonExtend icon={<PlusOutlined />} onClick={() => setViewMucThuDongDo(true)} size='small' type='primary'>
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
