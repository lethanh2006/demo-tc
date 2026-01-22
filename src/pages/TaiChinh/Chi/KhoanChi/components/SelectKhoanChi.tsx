import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import FormNguonChi from './Form';

const SelectKhoanChi = (props: {
	value?: string;
	onChange?: any;
	hasCreate?: boolean;
	multiple?: boolean;
	selectMa?: boolean;
	style?: React.CSSProperties;
	disabled?: boolean;
}) => {
	const { value, onChange, hasCreate, multiple, selectMa, style, disabled } = props;
	const { danhSach, getAllModel, setVisibleForm, visibleForm, setEdit, setRecord } = useModel('chi.khoanchi');
	const intl = useIntl();

	useEffect(() => {
		if (!visibleForm) getAllModel();
	}, [visibleForm]);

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
					value={value}
					onChange={onChange}
					options={danhSach.map((item) => ({
						key: item._id,
						value: selectMa ? item.ma : item._id,
						label: `${item.ten} - ${item.ma}`,
					}))}
					disabled={disabled}
					showSearch
					optionFilterProp='label'
					placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.chonKhoanChi' })}
					style={{ width: '100%', ...style }}
					showArrow
				/>
			</div>

			{hasCreate !== false ? (
				<>
					<Button icon={<PlusOutlined />} onClick={onAddNew} />
					<Modal open={visibleForm} style={{ padding: 0 }} footer={null} onCancel={() => setVisibleForm(false)}>
						<FormNguonChi />
					</Modal>
				</>
			) : null}
		</div>
	);
};

export default SelectKhoanChi;
