import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ConfirmGachSoDu = (props: {
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { hoanTienSinhVienModel, hoanTienManySinhVienModel, selectedIds, setSelectedIds, formSubmiting, record } =
		useModel('thu.doisoat');
	const [form] = Form.useForm();
	const { visibleForm, setVisibleForm, getData } = props;
	const intl = useIntl();

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (values: any) => {
		if (!!selectedIds?.length) {
			await hoanTienManySinhVienModel({ ...values, danhSachUserSsoId: selectedIds?.map((item) => item) }, getData)
				.then(() => {
					setSelectedIds([]);
					setVisibleForm(false);
				})
				.catch((err) => console.log(err));
		} else {
			await hoanTienSinhVienModel({ ...values, userSsoId: record?.userSsoId }, getData)
				.then(() => setVisibleForm(false))
				.catch((err) => console.log(err));
		}
	};

	return (
		<Modal
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			footer={null}
			width={600}
			title={intl.formatMessage({ id: 'thongtinthu.doisoat.confirm.title' })}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
						alignItems: 'center',
						marginBottom: 24,
					}}
				>
					<div style={{ fontSize: 48 }} className='text-success'>
						<CheckCircleOutlined />
					</div>
					<div style={{ textAlign: 'center' }}>
						{intl.formatMessage(
							{ id: 'thongtinthu.doisoat.confirm.message' },
							{ count: !!selectedIds?.length ? selectedIds?.length : 1 },
						)}
					</div>
				</div>

				<Form.Item
					label={intl.formatMessage({ id: 'thongtinthu.doisoat.confirm.ghichu' })}
					name='ghiChu'
					rules={[...rules.text, ...rules.length(200)]}
				>
					<Input placeholder={intl.formatMessage({ id: 'thongtinthu.doisoat.confirm.nhapghichu' })} />
				</Form.Item>
				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmGachSoDu;
