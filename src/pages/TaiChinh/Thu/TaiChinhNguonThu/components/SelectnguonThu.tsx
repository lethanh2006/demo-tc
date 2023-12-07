import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import FormNguonChi from './Form';

const SelectNguonThu = (props: {
	value?: string;
	onChange?: any;
	hasCreate?: boolean;
	allowClear?: boolean;
	multiple?: boolean;
	style?: React.CSSProperties;
	selectMa?: boolean;
	disabled?: boolean;
}) => {
	const { value, onChange, hasCreate, multiple, style, allowClear, selectMa, disabled } = props;
	const { danhSach, setVisibleForm, visibleForm, setEdit, setRecord, getNguonThuKichHoatModel } =
		useModel('thu.nguonthu');

	useEffect(() => {
		if (!visibleForm) getNguonThuKichHoatModel();
	}, [visibleForm]);

	const onAddNew = () => {
		setRecord(undefined);
		setEdit(false);
		setVisibleForm(true);
	};

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<div className={hasCreate !== false && !disabled ? 'width-select-custom' : 'fullWidth'}>
				<Select
					disabled={disabled}
					mode={multiple ? 'multiple' : undefined}
					value={value}
					style={style}
					onChange={onChange}
					allowClear={allowClear}
					options={danhSach.map((item) => ({
						key: item._id,
						value: selectMa ? item.ma : item._id,
						label: `${item.name} - ${item.ma}`,
					}))}
					showSearch
					optionFilterProp='label'
					placeholder='Chọn nguồn thu'
				/>
			</div>

			{hasCreate !== false && !disabled ? (
				<>
					<Button icon={<PlusOutlined />} onClick={onAddNew} />
					<Modal visible={visibleForm} bodyStyle={{ padding: 0 }} footer={null} onCancel={() => setVisibleForm(false)}>
						<FormNguonChi title='nguồn thu' />
					</Modal>
				</>
			) : null}
		</div>
	);
};

export default SelectNguonThu;
