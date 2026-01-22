import { Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectLinhVucChung = (props: {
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
}) => {
	const { value, onChange, multiple, allowClear, placeholder, disabled, hasDefault, selectMa, style } = props;
	const { getAllModel, visibleForm } = useModel('danhmuc.linhvuc');
    const intl = useIntl();
	const [danhSach, setDanhSach] = useState<LinhVuc.IRecord[]>();

	useEffect(() => {
		if (!visibleForm)
			getAllModel(undefined, undefined, undefined, undefined, undefined, false).then((data) => {
				setDanhSach(data);
				// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
				// Thì chọn phần tử đầu tiên
				if (hasDefault && data.length === 1 && !!onChange) onChange(selectMa ? data[0].ma : data[0]._id);
			});
	}, [visibleForm]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			disabled={disabled}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={_.uniqBy(danhSach, (item) => item.maLinhVucCha)
				?.filter((item) => item.linhVucCha)
				.map((item) => ({
					key: item._id,
					value: selectMa ? item.maLinhVucCha : item._id,
					label: item?.linhVucCha?.ten,
				}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'danhmuc.linhvuc.select.chung' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectLinhVucChung;
