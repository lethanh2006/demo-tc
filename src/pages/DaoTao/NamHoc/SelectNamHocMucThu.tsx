import { Select } from 'antd';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectNamHocMucThu = (props: {
	value?: string;
	onChange?: (val?: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	style?: React.CSSProperties;
	selectMa?: boolean;
}) => {
	const { value, onChange, multiple, allowClear, style, selectMa } = props;
	const { record, danhSach } = useModel('daotao.namhoc');

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach
				.filter((item) => item._id !== record?._id)
				?.map((item) => ({
					key: item._id,
					value: selectMa ? item.ma : item._id,
					label: item.ten,
				}))}
			showSearch
			optionFilterProp='label'
			placeholder='Chọn năm học'
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectNamHocMucThu;
