import { Select } from 'antd';
import { useEffect, useState } from 'react';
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
	isSetRecord?: boolean;
	hasDefault?: boolean;
	selectMa?: boolean;
}) => {
	const { value, onChange, multiple, allowClear, style, isSetRecord, hasDefault, selectMa } = props;
	const { record, getAllModel, visibleForm } = useModel('daotao.namhoc');
	const [danhSach, setDanhSach] = useState<NamHoc.IRecord[]>();

	useEffect(() => {
		if (!visibleForm)
			getAllModel(isSetRecord, { ma: -1 }).then((res) => {
				if (record?._id) setDanhSach(res.filter((item) => item._id !== record?._id));
				if (hasDefault && onChange) onChange(selectMa ? res?.[0]?.ma : res?.[0]?._id);
			});
	}, [visibleForm, record?._id]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach?.map((item) => ({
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
