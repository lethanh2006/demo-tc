import { Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectDuToanKinhPhi = (props: {
	value?: string;
	onChange?: (val?: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	style?: React.CSSProperties;
	isSetRecord?: boolean;
	idKHHĐ: string;
	disabled?: boolean;
}) => {
	const intl = useIntl();
	const { value, onChange, multiple, allowClear, style, isSetRecord, idKHHĐ, disabled } = props;
	const { danhSach, getAllModel } = useModel('kehoachnam.dutoankinhphi');

	useEffect(() => {
		if (idKHHĐ) getAllModel(!!isSetRecord, undefined, { keHoachHoatDongNamId: idKHHĐ });
	}, [idKHHĐ]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			disabled={disabled}
			allowClear={allowClear}
			value={value}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: item._id,
				label: item.hoatDong,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chondutoankinhphi' })}
			style={{ width: '100%', ...style }}
			showArrow
		/>
	);
};

export default SelectDuToanKinhPhi;
