import UploadFile from '@/components/Upload/UploadFile';
import SelectTags from '@/pages/QuyTrinhDong/QuanLyTag/select';
import { buildUpLoadFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { renderFileListUrl } from '@/utils/utils';
import { useIntl, useModel } from 'umi';

import { Button, Card, Col, Form, Input, Row, Spin } from 'antd';
import { useEffect } from 'react';

const FormVanBan = () => {
	const intl = useIntl();
	const { record, edit, postModel, putModel, setVisibleForm, loading } = useModel('quytrinh.quanlyvanban');
	const [form] = Form.useForm();
	const onFinish = async (val: any) => {
		try {
			const url = await buildUpLoadFile(val, 'url');
			if (edit) {
				putModel(record?._id, { ...val, url });
			} else {
				postModel({ ...val, url });
			}
		} catch (e) {
			console.log(e);
		}
	};
	useEffect(() => {
		if (edit && record) {
			form.setFieldsValue({ ...record });
		}
	}, [edit, record]);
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
								label={intl.formatMessage({ id: 'quytrinhdong.tenvanban' })}
								name={'ten'}
								rules={[...rules.required, ...rules.length(200)]}
							>
								<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhaptenvanban' })} autoFocus />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.so' })}
								name={'ma'}
								rules={[...rules.required, ...rules.length(50)]}
							>
								<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhapso' })} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.phanloai' })}
								name={'tags'}
								rules={[...rules.required]}
							>
								<SelectTags multiple valueGet={'ten'} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.filedinhkem' })}
								name={'url'}
								rules={[...rules.required, ...rules.fileRequired]}
								initialValue={renderFileListUrl(record?.url ?? '')}
							>
								<UploadFile maxCount={1} accept={'.docx, .pdf'} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button type={'primary'} htmlType={'submit'} style={{ marginRight: 8 }}>
										{edit
											? intl.formatMessage({ id: 'global.button.chinhsua' })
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
export default FormVanBan;
