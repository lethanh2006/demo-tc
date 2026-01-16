import { Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectUuDaiDotThu = (props: {
	value?: string;
	onChange?: (id: string | string[] | null) => void;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	placeholder?: string;
	hasDefault?: boolean;
	selectMa?: boolean;
	style?: React.CSSProperties;
	isSetRecord?: boolean;
}) => {
	const intl = useIntl();
	const { value, onChange, multiple, allowClear, placeholder, disabled, hasDefault, selectMa, style, isSetRecord } =
		props;
	const { danhSach, getAllModel, loading } = useModel('thu.dotuudai');

	useEffect(() => {
		getAllModel(isSetRecord).then((data) => {
			// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
			// Thì chọn phần tử đầu tiên
			if (hasDefault && data.length === 1 && !!onChange)
				onChange(selectMa ? data[0].maUuDai : data[0].uuDai?._id ?? null);
		});
	}, []);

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
				value: selectMa ? item.maUuDai : item.uuDai?._id,
				label: `${item?.uuDai?.ten ?? ''} - ${item.maUuDai} (${item.uuDai?.phanTramUuDai ?? ''}%)`,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'thongtinthu.dotthu.uudaichon' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectUuDaiDotThu;
