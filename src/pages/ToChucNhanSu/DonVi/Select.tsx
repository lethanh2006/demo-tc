import { Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectDonVi = (props: {
	value?: string;
	onChange?: (val: string, option: any) => void;
	multiple?: boolean;
	disabled?: boolean;
	style?: React.CSSProperties;
	allowClear?: boolean;
	placeholder?: string;
	selectId?: boolean;
}) => {
	const { value, onChange, multiple, disabled, style, allowClear, placeholder, selectId } = props;
	const { danhSach, getAllModel, loading } = useModel('tochucnhansu.donvi');

	useEffect(() => {
		// Fix cứng Bộ môn
		// [
		// 	{
		// 		active: true,
		// 		field: 'loaiPhongBanId',
		// 		values: ['64803abec0fb527080456a32'],
		// 		operator: EOperatorType.EQUAL,
		// 	},
		// ];
		getAllModel();
	}, []);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			value={value}
			allowClear={allowClear}
			onChange={onChange}
			disabled={disabled}
			options={danhSach.map((item) => ({
				key: item._id,
				value: selectId ? item?._id : item.maDonVi,
        rawData:item,
				label: `${item.ten} (${item.maDonVi ?? ''})`,
			}))}
			showSearch
			showArrow
			optionFilterProp='label'
			placeholder={placeholder || 'Chọn đơn vị'}
			style={{ width: '100%', ...style }}
			loading={loading}
		/>
	);
};

export default SelectDonVi;
