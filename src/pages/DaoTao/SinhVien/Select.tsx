import { EOperatorType } from '@/components/Table/constant';
import { Select, Spin, Empty } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useModel } from 'umi';

const SelectSinhVienDebounce = (props: {
	value?: string | string[];
	onChange?: (val: string | string[] | null) => void;
	multiple?: boolean;
	disabled?: boolean;
	style?: React.CSSProperties;
}) => {
	const { value, onChange, multiple, disabled, style } = props;
	const { danhSach, getModel, setFilters, filters, loading } = useModel('daotao.sinhvien');

	useEffect(() => {
		getModel(
			undefined,
			(!filters || !filters.length) && value && value.length
				? [
						{
							active: true,
							field: 'ssoId',
							values: Array.isArray(value) ? value : [value],
							operator: EOperatorType.INCLUDE,
						},
				  ]
				: undefined,
			undefined,
			1,
			20,
		);
	}, [JSON.stringify(filters), value]);

	const searchDebounceSinhVien = _.debounce((val) => {
		setFilters([{ active: true, field: 'ten', values: [val], operator: EOperatorType.CONTAIN }]);
	}, 800);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			value={value}
			onChange={onChange}
			disabled={disabled}
			onSearch={(val) => searchDebounceSinhVien(val)}
			notFoundContent={
				loading ? (
					<Spin spinning={true} tip='Đang tìm kiếm...' style={{ width: '100%', margin: 10 }} />
				) : (
					<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description='Không có dữ liệu, hãy thử nhập từ khóa khác!' />
				)
			}
			options={danhSach.map((item) => ({
				key: item?.ssoId,
				value: item?.ssoId,
				label: `${item.ten} - ${item.ma}`,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder='Chọn sinh viên (tìm kiếm theo họ tên sinh viên)'
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectSinhVienDebounce;
