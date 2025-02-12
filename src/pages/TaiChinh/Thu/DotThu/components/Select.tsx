import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';

const SelectDotThu = (props: {
	value?: string;
	onChange?: (val: string | string[] | null) => void;
	allowClear?: boolean;
	multiple?: boolean;
	style?: React.CSSProperties;
	disabled?: boolean;
	isSetRecord?: boolean;
	selectAll?: boolean;
	condition?: Partial<Pick<DotThu.IRecord, 'maHocKy'>>;
}) => {
	const { value, onChange, multiple, style, allowClear, disabled, isSetRecord, selectAll, condition } = props;
	const { danhSach, getAllModel, loading } = useModel('thu.dotthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');

	useEffect(() => {
		const temp = condition ?? {};
		if (!selectAll) Object.assign(temp, { kichHoat: true });
		Object.assign(temp, { dataPartitionCode: recPhanVung?.dataPartitionCode });
		getAllModel(!!isSetRecord, undefined, temp);
	}, [JSON.stringify(condition), recPhanVung?.dataPartitionCode]);

	return (
		<Select
			disabled={disabled}
			loading={loading}
			mode={multiple ? 'multiple' : undefined}
			value={value}
			allowClear={allowClear}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: item._id,
				label: `${item.tenDot}`,
			}))}
			style={style}
			showSearch
			optionFilterProp='label'
			placeholder='Chọn đợt thu'
			showArrow
		/>
	);
};

export default SelectDotThu;
