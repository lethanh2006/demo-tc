import { EOperatorType } from '@/components/Table/constant';
import { Empty, Select, Spin } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectLopHanhChinhDebounce = (props: {
	value?: string;
	onChange?: any;
	multiple?: boolean;
	disabled?: boolean;
}) => {
	const { value, onChange, multiple, disabled } = props;
	const { danhSach, getModel, setFilters, filters, loading } = useModel('daotao.lophanhchinh');

	useEffect(() => {
		getModel(
			undefined,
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

	const searchDebounceLopHanhChinh = _.debounce((val) => {
		setFilters([{ active: true, field: 'ten', values: [val], operator: EOperatorType.CONTAIN }]);
	}, 800);

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<Select
				mode={multiple ? 'multiple' : undefined}
				value={value}
				onChange={onChange}
				disabled={disabled}
				notFoundContent={
					loading ? (
						<Spin spinning={true} tip='Đang tìm kiếm...' style={{ width: '100%', margin: 10 }} />
					) : (
						<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description='Không có dữ liệu, hãy thử nhập từ khóa khác!' />
					)
				}
				onSearch={(val) => searchDebounceLopHanhChinh(val)}
				options={danhSach.map((item) => ({
					key: item._id,
					value: item._id,
					label: `${item.ten}`,
				}))}
				showSearch
				optionFilterProp='label'
				placeholder='Chọn lớp hành chính (tìm kiếm theo tên)'
			/>
		</div>
	);
};

export default SelectLopHanhChinhDebounce;
