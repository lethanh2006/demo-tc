import { Select } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectCoSoDaoTao = (props: {
	value?: string | string[];
	onChange?: (id?: string | string[] | null) => void;
	multiple?: boolean;
	allowClear?: boolean;
	placeholder?: string;
	style?: React.CSSProperties;
	hasDefault?: boolean;
	disabled?: boolean;
	hideAll?: boolean;
}) => {
	const { value, onChange, multiple, allowClear, placeholder, style, hasDefault, disabled, hideAll } = props;
	const { danhSach, getAllModel, loading } = useModel('daotao.cosodaotao');
	const dataHienThi =
		hasDefault || hideAll ? danhSach : [{ _id: null, ten: 'Tất cả cơ sở đào tạo', ma: null }, ...danhSach];

	useEffect(() => {
		if (!danhSach.length)
			getAllModel().then((data) => {
				// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
				// Thì chọn phần tử đầu tiên
				if (hasDefault && !!onChange) onChange(data?.filter((i) => i.coSoChinh)?.[0]?.ma);
			});
		else if (hasDefault && !!onChange) onChange(danhSach?.filter((i) => i.coSoChinh)?.[0]?.ma);
	}, []);

	return (
		<Select
			disabled={disabled}
			mode={multiple ? 'multiple' : undefined}
			allowClear={allowClear}
			value={value || null}
			loading={loading}
			onChange={onChange}
			options={dataHienThi.map((item) => ({
				key: item._id,
				value: item.ma,
				label: item?.ten,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={placeholder ?? 'Chọn cơ sở đào tạo'}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectCoSoDaoTao;
