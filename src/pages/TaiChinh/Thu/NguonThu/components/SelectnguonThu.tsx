import { Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';

const SelectNguonThu = (props: {
	value?: string;
	onChange?: any;
	allowClear?: boolean;
	multiple?: boolean;
	style?: React.CSSProperties;
	selectMa?: boolean;
	disabled?: boolean;
}) => {
	const { value, onChange, multiple, style, allowClear, selectMa, disabled } = props;
	const { danhSach, getNguonThuKichHoatModel, loading } = useModel('thu.nguonthu');

	useEffect(() => {
		getNguonThuKichHoatModel();
	}, []);

	return (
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
			showArrow
			loading={loading}
		/>
	);
};

export default SelectNguonThu;
