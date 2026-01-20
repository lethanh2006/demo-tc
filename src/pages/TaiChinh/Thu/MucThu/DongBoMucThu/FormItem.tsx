import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat, inputParse } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Input, InputNumber, Modal } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormItem from '../components/Form';

const FormItemDongBoMucThu = (props: any) => {
	const intl = useIntl();
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { loading, setEdit, setRecord } = useModel('thu.mucthu');
	const { value = [], onChange } = props;
	const [viewMucThuDongDo, setViewMucThuDongDo] = useState<boolean>(false);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: MucThu.IRecord) => {
		const data = [rec, ...value];
		if (onChange) onChange(data);
		setViewMucThuDongDo(false);
	};

	const onChangeAmount = (index: number, amount: number | string | null) => {
		const data = [...value];
		if (data.length && index >= 0 && index < data.length && onChange) {
			data[index].unitAmount = Number(amount);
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
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ma' }),
			dataIndex: 'ma',
			width: 120,
			render: (val, rec) => {
				return (
					<Input
						placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapma' })}
						style={{ width: '100%' }}
						prefix={`${recNamHoc?.ma.slice(-2)}_`}
						value={value?.[rec.index - 1].ma}
						onChange={(ma: any) => onChangeMa(rec.index - 1, ma?.target?.value)}
					/>
				);
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ten' }),
			dataIndex: 'name',
			width: 200,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.loaikhoanthu' }),
			dataIndex: 'maKhoanThu',
			width: 150,
			render: (val, rec) => rec.khoanThu?.name ?? val,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' }),
			dataIndex: 'unitAmount',
			width: 150,
			render: (val, rec) => (
				<InputNumber
					placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapmucthu' })}
					min={0}
					style={{ width: '100%' }}
					formatter={inputFormat}
					parser={inputParse}
					addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
					value={value?.[rec.index - 1].unitAmount}
					onChange={(amount) => onChangeAmount(rec.index - 1, amount ?? 0)}
				/>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<ButtonExtend
					tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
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
				{intl.formatMessage({ id: 'thongtinthu.mucthu.danhsach' })}
			</div>
			<TableStaticData loading={loading} columns={columns} data={value ?? []} addStt size='small' hasTotal>
				<ButtonExtend
					icon={<PlusOutlined />}
					onClick={() => {
						setRecord(undefined);
						setEdit(false);
						setViewMucThuDongDo(true);
					}}
					size='small'
					type='primary'
				>
					{intl.formatMessage({ id: 'global.button.themmoi' })}
				</ButtonExtend>
			</TableStaticData>

			<Modal
				open={viewMucThuDongDo}
				onCancel={() => setViewMucThuDongDo(false)}
				footer={null}
				title={intl.formatMessage({ id: 'thongtinthu.mucthu.themmoi.title' })}
				width={800}
				maskClosable={false}
			>
				<FormItem onOk={onAdd} isDongBo visible={viewMucThuDongDo} setVisible={setViewMucThuDongDo} />
			</Modal>
		</>
	);
};

export default FormItemDongBoMucThu;
