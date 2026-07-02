import { Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectHinhThucThanhToan = (props: {
	value?: string;
	onChange?: (id: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	placeholder?: string;
	selectMa?: boolean;
	selectCode?: boolean;
	style?: React.CSSProperties;
}) => {
	const { value, onChange, multiple, allowClear, placeholder, disabled, selectMa, selectCode, style } = props;
	const { danhSach, getAllModel, loading } = useModel('danhmuc.hinhthucthanhtoan');
	const intl = useIntl();

	useEffect(() => {
		if (!danhSach.length) getAllModel();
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
				value: selectCode ? item.code : selectMa ? item.maNganHang : item._id,
				label: [item.maNganHang, item.tenNganHang].join(' - '),
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.select.placeholder' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectHinhThucThanhToan;
