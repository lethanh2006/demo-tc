import UploadFile from '@/components/Upload/UploadFile';
import { exportBieuMauCloseBill } from '@/services/TaiChinh/Thu/HoaDon';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ImportCloseBill = (props: { visible: boolean; setVisible: (val: boolean) => void; getData: () => void }) => {
	const { visible, setVisible, getData } = props;
	const [form] = Form.useForm();
	const { importCloseBillModel, formSubmiting } = useModel('thu.hoadon');
	const intl = useIntl();

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onDownloadTemplate = () => {
		try {
			exportBieuMauCloseBill().then((res: any) =>
				fileDownload(res.data, intl.formatMessage({ id: 'thongtinthu.phieuthu.import_dong.file_mau' })),
			);
		} catch (er) {
			console.log('🚀 er:', er);
		}
	};

	const onFinish = async (values: any) => {
		values.file = values?.file?.fileList?.[0].originFileObj;

		importCloseBillModel(values, getData)
			.then((res: any) => {
				setVisible(false);
			})
			.catch((err: any) => console.log(err));
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.import_dong.title' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			destroyOnClose
		>
			<Form layout='vertical' onFinish={onFinish} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<Form.Item
							name='file'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.file_data' })}
							rules={[...rules.fileRequired]}
						>
							<UploadFile
								accept='.xls, .xlsx'
								drag
								buttonDescription={intl.formatMessage({ id: 'thongtinthu.phieuthu.choose_file' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} style={{ textAlign: 'center', marginTop: 8 }}>
						<i>{intl.formatMessage({ id: 'thongtinthu.phieuthu.use_sample_file' })}</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={onDownloadTemplate}>
							{intl.formatMessage({ id: 'thongtinthu.phieuthu.download_sample' })}
						</Button>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ImportCloseBill;
