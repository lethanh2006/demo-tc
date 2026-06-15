// import type { LichThi } from '@/services/LichThi/typings';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, InputNumber } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormBacThue = (props: {
	onCancel: any;
	edit: boolean;
	record?: QuanLyBieuThue.IFormBacThue;
	onSubmit: (values: QuanLyBieuThue.IFormBacThue) => void;
}) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { formSubmiting } = useModel('quanlybacthue.quanlybacthue');

	useEffect(() => {
		if (props.edit) {
			form.setFieldsValue(props.record);
		} else resetFieldsForm(form);
	}, [props.record]);

	const onFinish = async (values: QuanLyBieuThue.IFormBacThue) => {
		props.onSubmit(values);
		props.onCancel();
	};

	return (
		<Card title={intl.formatMessage({ id: 'bieuthue.themmoibacthue' })}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item
					name='threshold'
					label={intl.formatMessage({ id: 'bieuthue.field.tinhthuetrenthang' })}
					rules={[...rules.required]}
				>
					<InputNumber
						placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.bacthue' })}
						min={0}
						style={{ width: '100%' }}
					/>
				</Form.Item>
				<Form.Item
					name='taxRate'
					label={intl.formatMessage({ id: 'bieuthue.field.thuesuat' })}
					rules={[...rules.required]}
				>
					<InputNumber
						min={0}
						placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.tinhthuetrenthang' })}
						style={{ width: '100%' }}
					/>
				</Form.Item>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'bieuthue.luulai' })}
					</Button>
					<Button onClick={() => props.onCancel()}>{intl.formatMessage({ id: 'bieuthue.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormBacThue;
