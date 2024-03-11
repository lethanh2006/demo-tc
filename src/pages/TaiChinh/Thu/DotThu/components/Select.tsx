import { Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';

const SelectDotThu = (props: {
	value?: string;
	onChange?: (val: string | string[] | null) => void;
	allowClear?: boolean;
	multiple?: boolean;
	style?: React.CSSProperties;
	disabled?: boolean;
	isSetRecord?: boolean;
	selectAll?: boolean;
}) => {
	const { value, onChange, multiple, style, allowClear, disabled, isSetRecord, selectAll } = props;
	const { danhSach, getAllModel, loading } = useModel('thu.dotthu');

	useEffect(() => {
		getAllModel(!!isSetRecord, undefined, selectAll ? undefined : { kichHoat: true });
	}, []);

	return (
		<Select
			disabled={disabled}
			loading={loading}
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
	);
};

export default SelectDotThu;
