import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import FormDotThu from './Form';

const SelectDotThu = (props: {
	value?: string;
	onChange?: any;
	hasCreate?: boolean;
	allowClear?: boolean;
	multiple?: boolean;
	style?: React.CSSProperties;
	disabled?: boolean;
	isSetRecord?: boolean;
}) => {
	const { value, onChange, hasCreate, multiple, style, allowClear, disabled, isSetRecord } = props;
	const { danhSach, getAllModel, setVisibleForm, visibleForm, setEdit, setRecord } = useModel('thu.dotthu');

	useEffect(() => {
		if (!visibleForm) getAllModel(!!isSetRecord);
	}, [visibleForm]);

	const onAddNew = () => {
		setRecord(undefined);
		setEdit(false);
		setVisibleForm(true);
	};

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<div className={hasCreate !== false ? 'width-select-custom' : 'fullWidth'}>
				<Select
					disabled={disabled}
					mode={multiple ? 'multiple' : undefined}
					value={value}
					allowClear={allowClear}
					onChange={onChange}
					options={danhSach.map((item) => ({
						key: item._id,
						value: item._id,
						label: `${item.tenDot}`,
					}))}
					style={style}
					showSearch
					optionFilterProp='label'
					placeholder='Chọn đợt thu'
					showArrow
				/>
			</div>

			{hasCreate !== false ? (
				<>
					<Button disabled={disabled} icon={<PlusOutlined />} onClick={onAddNew} />
					<Modal visible={visibleForm} bodyStyle={{ padding: 0 }} footer={null} onCancel={() => setVisibleForm(false)}>
						<FormDotThu />
					</Modal>
				</>
			) : null}
		</div>
	);
};

export default SelectDotThu;
