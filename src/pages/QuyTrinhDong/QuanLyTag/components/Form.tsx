import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row, Spin } from 'antd';
import { useIntl, useModel } from 'umi';

import { useEffect } from 'react';

const FormTag = () => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, edit, postModel, putModel, setVisibleForm, loading } = useModel('quytrinh.quanlytag');
	const onFinish = async (values: any) => {
		try {
			const payload = {
				...values,
			};
			if (edit) {
				putModel(record?._id, payload);
			} else {
				postModel(payload);
			}
		} catch (e) {
			console.log(e);
		}
	};
	useEffect(() => {
		if (record && edit) {
			form.setFieldsValue(record);
		}
	}, [record, edit]);
	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Spin spinning={loading}>
				<Form onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.tennhan' })}
								name={'ten'}
								rules={[...rules.required, ...rules.length(100)]}
							>
								<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhaptennhan' })} autoFocus />
							</Form.Item>
						</Col>

						<Col span={24}>
							<Form.Item>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
										{edit
											? intl.formatMessage({ id: 'global.button.luulai' })
											: intl.formatMessage({ id: 'global.button.themmoi' })}
									</Button>
									<Button
										onClick={() => {
											setVisibleForm(false);
										}}
									>
										{intl.formatMessage({ id: 'global.button.dong' })}
									</Button>
								</div>
							</Form.Item>
						</Col>
					</Row>
				</Form>
			</Spin>
		</Card>
	);
};
export default FormTag;
