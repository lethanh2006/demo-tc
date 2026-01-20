import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectUuDai = (props: {
	value?: string;
	onChange?: (id: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	placeholder?: string;
	hasDefault?: boolean;
	selectMa?: boolean;
	style?: React.CSSProperties;
	isSetRecord?: boolean;
	condition?: Partial<UuDaiThanhToan.IRecord>;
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
		isSetRecord,
		condition,
	} = props;
	const { danhSach, getAllModel, loading } = useModel('danhmuc.uudai');
	const intl = useIntl();

	useEffect(() => {
		getAllModel(isSetRecord, undefined, condition).then((data) => {
			// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
			// Thì chọn phần tử đầu tiên
			if (hasDefault && data.length === 1 && !!onChange) onChange(selectMa ? data[0].ma : data[0]._id);
		});
	}, [JSON.stringify(condition)]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			loading={loading}
			disabled={disabled}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: selectMa ? item.ma : item._id,
				label: `${item?.ten} - ${item.ma} (${item.phanTramUuDai}%)`,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'danhmuc.uudai.chonuudai' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectUuDai;
