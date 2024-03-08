import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectDotKeHoachNam = (props: {
	value?: string;
	onChange?: (val?: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	style?: React.CSSProperties;
	isSetRecord?: boolean;
	condition?: Partial<KeHoachNam.IDotKeHoachNam>;
}) => {
	const { value, onChange, multiple, allowClear, style, isSetRecord, condition } = props;
	const { danhSach, getAllModel } = useModel('kehoachnam.dotkehoachnam');

	useEffect(() => {
		getAllModel(!!isSetRecord, undefined, condition);
	}, [JSON.stringify(condition)]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: item._id,
				label: item.ten,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder='Chọn đợt kế hoạch năm'
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectDotKeHoachNam;
