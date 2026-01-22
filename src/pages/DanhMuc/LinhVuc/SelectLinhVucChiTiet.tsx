import { Select } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectLinhVucChiTiet = (props: {
	value?: string;
	onChange?: (id: string) => void;
	hasCreate?: boolean;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	placeholder?: string;
	hasDefault?: boolean;
	selectMa?: boolean;
	style?: React.CSSProperties;
	condition?: Partial<LinhVuc.IRecord>;
	isSetRecord?: boolean;
}) => {
	const {
		value,
		onChange,
		multiple,
		allowClear,
		placeholder,
		disabled,
		hasDefault,
		selectMa,
		style,
		condition,
		isSetRecord,
	} = props;
	const { getAllModel } = useModel('danhmuc.linhvuc');
    const intl = useIntl();
	const [danhSach, setDanhSach] = useState<LinhVuc.IRecord[]>();

	useEffect(() => {
		getAllModel(isSetRecord, undefined, { ...condition }, undefined, undefined, false).then((data) => {
			setDanhSach(data);
			// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
			// Thì chọn phần tử đầu tiên
			if (hasDefault && data.length === 1 && !!onChange) onChange(selectMa ? data[0].ma : data[0]._id);
		});
	}, [JSON.stringify(condition)]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			disabled={disabled}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach?.map((item) => ({
				key: item._id,
				value: selectMa ? item.ma : item._id,
				label: item?.ten,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'danhmuc.linhvuc.select.chitiet' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectLinhVucChiTiet;
