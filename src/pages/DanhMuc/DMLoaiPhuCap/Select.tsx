
import {  Select } from 'antd';
import { type CSSProperties, useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import { type BaseOptionType } from 'antd/lib/select';

export const SelectLoaiPhuCap = (props: {
	allowClear?: boolean;
	value?: string;
	onChange?: (value: string, option: BaseOptionType) => void;
	hasCreate?: boolean;
	multiple?: boolean;
	disabled?: boolean;
	placeholder?: string;
	style?: CSSProperties;
}) => {
	const intl = useIntl();
	const { value, onChange, multiple, disabled, placeholder, style, allowClear } = props;
	const { danhSach, getAllModel, visibleForm } = useModel('danhmuc.loaiphucap');

	useEffect(() => {
		if (!visibleForm) getAllModel();
	}, [visibleForm]);

	return (
		<Select
			allowClear={allowClear}
			style={style}
			disabled={disabled}
			mode={multiple ? 'multiple' : undefined}
			value={value}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: item._id,
				label: item.ten,
				rawData: item,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'danhmuc.loaiphucap.select.placeholder' })}
		/>
	);
};
