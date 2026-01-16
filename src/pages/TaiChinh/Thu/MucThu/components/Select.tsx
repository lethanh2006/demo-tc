import { EOperatorType } from '@/components/Table/constant';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat } from '@/utils/utils';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import CardFormItem from './CardForm';

const SelectMucThu = (props: {
	value?: string;
	onChange?: any;
	hasCreate?: boolean;
	multiple?: boolean;
	disabled?: boolean;
	condition?: Partial<MucThu.IRecord>;
	filters?: { khoanThus?: string[] };
	selectMa?: boolean;
	allowClear?: boolean;
}) => {
	const intl = useIntl();
	const { value, onChange, hasCreate, multiple, disabled, condition, filters, selectMa, allowClear } = props;
	const { danhSach, getAllModel, setVisibleForm, visibleForm, setEdit, setRecord, loading } = useModel('thu.mucthu');

	useEffect(() => {
		if (!visibleForm)
			getAllModel(
				false,
				undefined,
				{ ...condition, active: true },
				filters
					? [
							{
								active: true,
								field: 'maKhoanThu',
								values: filters?.khoanThus ?? [],
								operator: EOperatorType.INCLUDE,
							},
						]
					: undefined,
			);
	}, [visibleForm, JSON.stringify(condition), JSON.stringify(filters)]);

	const onAddNew = () => {
		setRecord(undefined);
		setEdit(false);
		setVisibleForm(true);
	};

	return (
		<div style={{ display: 'flex', gap: 8 }}>
			<div className={hasCreate !== false ? 'width-select-custom' : 'fullWidth'}>
				<Select
					mode={multiple ? 'multiple' : undefined}
					allowClear={allowClear}
					value={value}
					disabled={disabled}
					onChange={onChange}
					options={danhSach.map((item) => ({
						key: item._id,
						value: selectMa ? item.ma : item._id,
						label: `${item.name} - ${item.ma ?? ''} (${inputFormat(item.unitAmount ?? 0)} ${item.currency ?? ''})`,
					}))}
					showSearch
					optionFilterProp='label'
					placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.chonmucthu' })}
					showArrow
					loading={loading}
				/>
			</div>

			{hasCreate !== false ? (
				<>
					<Button icon={<PlusOutlined />} onClick={onAddNew} />
					<Modal open={visibleForm} style={{ padding: 0 }} footer={null} onCancel={() => setVisibleForm(false)}>
						<CardFormItem title={intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' })} />
					</Modal>
				</>
			) : null}
		</div>
	);
};

export default SelectMucThu;
