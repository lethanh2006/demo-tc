import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Form, Input } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormBacThue = (props: {
	onCancel: any;
	edit: boolean;
	record?: DanhMucBieuThue.IFormBacThue;
	onSubmit: (values: DanhMucBieuThue.IFormBacThue) => void;
}) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { formSubmiting } = useModel('danhmuc.bieuthue');

	useEffect(() => {
		if (props.edit) {
			form.setFieldsValue(props.record);
		} else {
			resetFieldsForm(form);
		}
	}, [props.edit]);

	const onFinish = async (values: DanhMucBieuThue.IFormBacThue) => {
		const payload = {
			threshold: Number(values.threshold),
			taxRate: values.taxRate / 100,
		};

		props.onSubmit(payload);
		props.onCancel();
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Form.Item
				name='threshold'
				label={intl.formatMessage({ id: 'bieuthue.field.tinhthuetrenthang' })}
				rules={[...rules.required, ...rules.number(undefined, 0, false)]}
			>
				<Input placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.tinhthuetrenthang' })} suffix={'VNĐ'} />
			</Form.Item>
			<Form.Item
				name='taxRate'
				label={intl.formatMessage({ id: 'bieuthue.field.thuesuat' })}
				rules={[...rules.required, ...rules.number(100, 0)]}
			>
				<Input placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.thuesuat' })} suffix={'%'} />
			</Form.Item>

			<div className='form-footer'>
				<Button loading={formSubmiting} htmlType='submit' type='primary'>
					{intl.formatMessage({ id: 'bieuthue.luulai' })}
				</Button>
				<Button onClick={() => props.onCancel()}>{intl.formatMessage({ id: 'bieuthue.huy' })}</Button>
			</div>
		</Form>
	);
};

export default FormBacThue;
