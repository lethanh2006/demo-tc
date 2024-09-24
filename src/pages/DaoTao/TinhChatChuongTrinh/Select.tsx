import { Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectTinhChatCt = (props: {
	value?: string;
	onChange?: (val?: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	style?: React.CSSProperties;
	disabled?: boolean;
	hasDefault?: boolean;
	hideAll?: boolean;
}) => {
	const { value, onChange, multiple, allowClear, style, disabled, hasDefault, hideAll } = props;
	const { danhSach, getAllModel } = useModel('daotao.tinhchatct');
	const dataHienThi =
		hasDefault || hideAll ? danhSach : [{ _id: null, ten: 'Tất cả tính chất', ma: null }, ...danhSach];

	useEffect(() => {
		if (!danhSach.length)
			getAllModel().then((data) => {
				// Nếu chưa chọn giá trị và (sau khi thêm mới hoặc data chỉ có 1 phần tử)
				// Thì chọn phần tử đầu tiên
				if (hasDefault && !!onChange) onChange(data?.filter((i) => i.tinhChatChinh)?.[0]?.ma);
			});
		else if (hasDefault && !!onChange) onChange(danhSach?.filter((i) => i.tinhChatChinh)?.[0]?.ma);
	}, []);

	return (
		<Select
			disabled={disabled}
			mode={multiple ? 'multiple' : undefined}
			allowClear={allowClear}
			value={value || null}
			onChange={onChange}
			options={dataHienThi.map((item) => ({
				key: item._id,
				value: item.ma,
				label: item.ten,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder='Chọn tính chất chương trình'
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectTinhChatCt;
