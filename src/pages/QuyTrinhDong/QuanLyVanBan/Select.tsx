import { Select, Spin } from 'antd';
import { CSSProperties, useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectVanBan = (props: {
	value?: string;
	onChange?: any;
	multiple?: boolean;
	disabled?: boolean;
	loadData?: boolean;
	allowClear?: boolean;
	placeholder?: string;
	hienThiMaQuocTich?: boolean;
	hasCreate?: boolean;
	dataState?: string;
	style?: CSSProperties;
}) => {
	const { value, onChange, multiple, loadData, allowClear, placeholder, disabled, style, dataState } = props;
	const { danhSach, getAllModel, loading } = useModel('quytrinh.quanlyvanban');

	useEffect(() => {
		if (loadData !== false) getAllModel();
	}, []);
	return (
		<>
			<Select
				notFoundContent={loading ? <Spin spinning={true} /> : undefined}
				mode={multiple ? 'multiple' : undefined}
				value={value}
				disabled={disabled}
				allowClear={allowClear}
				onChange={onChange}
				options={danhSach.map((item) => ({
					key: item._id,
					value: dataState ? item?.[dataState] : item._id,
					label: `${item?.ten}`,
				}))}
				style={style}
				showSearch
				optionFilterProp='label'
				placeholder={placeholder ?? 'Chọn văn bản'}
			/>
		</>
	);
};

export default SelectVanBan;
