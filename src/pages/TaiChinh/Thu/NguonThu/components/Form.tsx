import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormNguonThu = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('thu.nguonthu');
	const { title } = props;
	const intl = useIntl();

	/**
	 * Điền giá trị cho form
	 * Vì Modal không destroyOnClose nên phải chú ý chỗ này
	 */
	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: NguonThu.IRecord) => {
		const payload = {
			...record,
			...values,
			kichHoat: true,
		};

		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={intl.formatMessage(
				{ id: !edit ? 'thongtinthu.nguonthu.form.addtitle' : 'thongtinthu.nguonthu.form.edittitle' },
				{ title: title?.toLowerCase() },
			)}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'thongtinthu.nguonthu.manguonthu' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.nguonthu.form.nhapma' })} disabled={edit} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='name'
							label={intl.formatMessage({ id: 'thongtinthu.nguonthu.tennguonthu' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.nguonthu.form.nhapten' })} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormNguonThu;
