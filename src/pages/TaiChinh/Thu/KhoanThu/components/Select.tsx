import { EOperatorType } from '@/components/Table/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { Select } from 'antd';
import React, { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const SelectKhoanThu = (props: {
	value?: string;
	onChange?: (val: string) => void;
	multiple?: boolean;
	allowClear?: boolean;
	disabled?: boolean;
	condition?: Partial<KhoanThu.IRecord>;
	filters?: { nguonThus?: string[] };
	style?: React.CSSProperties;
	selectMa?: boolean;
}) => {
	const intl = useIntl();
	const { value, onChange, multiple, disabled, condition, filters, style, allowClear, selectMa } = props;
	const { danhSach, getAllModel, loading } = useModel('thu.khoanthu');

	useEffect(() => {
		getAllModel(
			false,
			undefined,
			condition,
			filters
				? [
						{
							active: true,
							field: 'maNguonThu',
							values: filters?.nguonThus ?? [],
							operator: EOperatorType.INCLUDE,
						},
				  ]
				: undefined,
		);
	}, [JSON.stringify(condition), JSON.stringify(filters)]);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			value={value}
			style={style}
			disabled={disabled}
			allowClear={allowClear}
			onChange={onChange}
			options={danhSach.map((item) => ({
				key: item._id,
				value: selectMa ? item.ma : item._id,
				label: `${item.name} - ${item.ma}`,
			}))}
			showSearch
			optionFilterProp='label'
			placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.chonkhoanthu' })}
			showArrow
			loading={loading}
		/>
	);
};

export default SelectKhoanThu;
