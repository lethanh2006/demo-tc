import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormNguonChi = (props: any) => {
	const intl = useIntl();
	const { title } = props;
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('chi.nguonchi');

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: NguonChi.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, kichHoat: true })
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='ten'
							label={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.ten' })} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.manguonchi' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.manguonchi' })} />
						</Form.Item>
					</Col>

					<Col xs={24}>
						<Form.Item
							name='moTa'
							label={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.mota' })}
							rules={[...rules.text, ...rules.length(1000)]}
						>
							<Input.TextArea placeholder={intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.nhapmota' })} />
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'thongtinchi.taichinhnguonchi.themnguonchi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormNguonChi;
