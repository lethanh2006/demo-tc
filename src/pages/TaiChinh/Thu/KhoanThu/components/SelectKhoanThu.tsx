import { EOperatorType } from '@/components/Table/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import FormNguonChi from './Form';

const SelectKhoanThu = (props: {
	value?: string;
	onChange?: (val: string) => void;
	hasCreate?: boolean;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	condition?: Partial<KhoanThu.Record>;
	filters?: { nguonThus?: string[] };
	style?: React.CSSProperties;
	selectMa?: boolean;
}) => {
	const { value, onChange, hasCreate, multiple, disabled, condition, filters, style, allowClear, selectMa } = props;
	const { danhSach, getAllModel, setVisibleForm, visibleForm, setEdit, setRecord } = useModel('thu.khoanthu');

	useEffect(() => {
		if (!visibleForm)
			getAllModel(
				false,
				undefined,
				condition,
				filters
					? [
							{
								active: true,
								field: 'maNguonThu',
								values: filters?.nguonThus ?? [],
								operator: EOperatorType.INCLUDE,
							},
					  ]
					: undefined,
			);
	}, [visibleForm, JSON.stringify(condition), JSON.stringify(filters)]);

	const onAddNew = () => {
		setRecord(undefined);
		setEdit(false);
		setVisibleForm(true);
	};

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<div className={hasCreate !== false ? 'width-select-custom' : 'fullWidth'}>
				<Select
					mode={multiple ? 'multiple' : undefined}
					value={value}
					style={style}
					disabled={disabled}
					allowClear={allowClear}
					onChange={onChange}
					options={danhSach.map((item) => ({
						key: item._id,
						value: selectMa ? item.ma : item._id,
						label: `${item.name} - ${item.ma}`,
					}))}
					showSearch
					optionFilterProp='label'
					placeholder='Chọn loại khoản thu'
				/>
			</div>

			{hasCreate !== false ? (
				<>
					<Button icon={<PlusOutlined />} onClick={onAddNew} />
					<Modal visible={visibleForm} bodyStyle={{ padding: 0 }} footer={null} onCancel={() => setVisibleForm(false)}>
						<FormNguonChi title='khoản thu' />
					</Modal>
				</>
			) : null}
		</div>
	);
};

export default SelectKhoanThu;
