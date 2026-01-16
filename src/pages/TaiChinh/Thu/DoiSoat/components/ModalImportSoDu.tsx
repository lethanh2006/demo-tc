import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalImportSoDu = (props: { visible: boolean; onCancel: () => void; onOk: () => void }) => {
	const { visible, onCancel, onOk } = props;
	const { formSubmiting, importSoDuSinhVienModel, exportDoiSoatModel } = useModel('thu.doisoat');
	const [form] = Form.useForm();
	const intl = useIntl();

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any) => {
		const file = values.file.fileList?.[0]?.originFileObj;
		if (file)
			importSoDuSinhVienModel({ file }).then(() => {
				onOk();
				form.resetFields();
			});
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinthu.doisoat.import.title' })}
			open={visible}
			onCancel={onCancel}
			footer={null}
			maskClosable={false}
			width={600}
		>
			<div className='fw500' style={{ marginBottom: 12 }}>
				{intl.formatMessage({ id: 'thongtinthu.doisoat.import.description' })}
			</div>

			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='file'
							label={intl.formatMessage({ id: 'thongtinthu.doisoat.import.taptin' })}
							rules={[...rules.fileRequired]}
						>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px' }}>
						<i>{intl.formatMessage({ id: 'thongtinthu.doisoat.import.instruction' })}</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => exportDoiSoatModel()}>
							{intl.formatMessage({ id: 'thongtinthu.doisoat.import.taifilemau' })}
						</Button>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'thongtinthu.doisoat.import.thuchien' })}
					</Button>
					<Button onClick={() => onCancel()}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalImportSoDu;
