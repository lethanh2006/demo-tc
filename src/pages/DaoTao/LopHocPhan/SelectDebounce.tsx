import { EOperatorType } from '@/components/Table/constant';
import { ELoaiLopHocPhan } from '@/services/DaoTao/LopHocPhan/constant';
import { Select, Spin } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectLopHocPhanDebounce = (props: {
	value?: string;
	onChange?: (val?: string) => void;
	multiple?: boolean;
	disabled?: boolean;
}) => {
	const { value, onChange, multiple, disabled } = props;
	const { danhSach, filters, setFilters, getModel, loading } = useModel('daotao.lophocphan');

	useEffect(() => {
		getModel(
			{ loai: ELoaiLopHocPhan.CHINH },
			!filters || !filters.length
				? value
					? [
							{
								active: true,
								field: '_id',
								values: Array.isArray(value) ? value : [value],
								operator: EOperatorType.INCLUDE,
							},
					  ]
					: undefined
				: undefined,
			undefined,
			1,
			20,
		);
	}, [filters, value]);

	const searchDebounceLopHocPhan = _.debounce((val) => {
		setFilters([{ active: true, field: 'ten', values: [val], operator: EOperatorType.CONTAIN }]);
	}, 800);

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<Select
				mode={multiple ? 'multiple' : undefined}
				value={value}
				onChange={onChange}
				disabled={disabled}
				notFoundContent={loading ? <Spin spinning={true} /> : undefined}
				onSearch={(val) => searchDebounceLopHocPhan(val)}
				options={danhSach.map((item) => ({
					key: item._id,
					value: item._id,
					label: `${item.ten}${item.hocPhan?.ten ? ` (${item.hocPhan.ten})` : ''}`,
				}))}
				showSearch
				optionFilterProp='label'
				placeholder='Chọn lớp học phần (tìm theo tên lớp)'
			/>
		</div>
	);
};

export default SelectLopHocPhanDebounce;
