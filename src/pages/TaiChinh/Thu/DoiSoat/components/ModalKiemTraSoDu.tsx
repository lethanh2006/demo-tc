import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalKiemTraSoDu = (props: { visible: boolean; onCancel: () => void }) => {
	const { visible, onCancel } = props;
	const { formSubmiting, kemTraSoSuSinhVienModel } = useModel('thu.doisoat');
	const [form] = Form.useForm();
	const intl = useIntl();

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onExportTemplate = () => {
		genExcelFile(
			[[intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.headermasv' })]],
			intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.filename' }),
		);
	};

	const onFinish = (values: any) => {
		const file = values.file.fileList?.[0]?.originFileObj;
		if (file)
			kemTraSoSuSinhVienModel({ file })
				.then()
				.catch((err) => console.log(err));
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.title' })}
			open={visible}
			onCancel={onCancel}
			footer={null}
			maskClosable={false}
			width={600}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='file'
							label={intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.taptin' })}
							rules={[...rules.fileRequired]}
						>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px' }}>
						<i>{intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.instruction' })}</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => onExportTemplate()}>
							{intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.taifilemau' })}
						</Button>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'thongtinthu.doisoat.kiemtra.thuchien' })}
					</Button>
					<Button onClick={() => onCancel()}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalKiemTraSoDu;
