import { Select } from 'antd';
import { type CSSProperties, useEffect } from 'react';
import { useModel } from 'umi';
import { type BaseOptionType } from 'antd/lib/select';
export const SelectHeSoHieuQua = (props: {
	allowClear?: boolean;
	value?: string;
	onChange?: (value: string, option: BaseOptionType) => void;
	hasCreate?: boolean;
	multiple?: boolean;
	disabled?: boolean;
	placeholder?: string;
	style?: CSSProperties;
}) => {
	const { value, onChange, multiple, disabled, placeholder, style, allowClear } = props;
	const { danhSach, getAllModel, visibleForm } = useModel('tochucnhansu.hesodanhgiahieuquacongviec');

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
				label: `${item.ten} (Hệ số: ${item?.heSo})`,
				rawData: item,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? 'Chọn hệ số'}
		/>
	);
};
