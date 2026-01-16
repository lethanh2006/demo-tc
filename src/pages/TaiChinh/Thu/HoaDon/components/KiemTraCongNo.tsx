import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const KiemTraCongNoSinhVien = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const intl = useIntl();
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const { kiemTraCongNoSinhVienModel, formSubmiting } = useModel('thu.hoadon');

	const transformDataToExcelFormat = () => {
		const headers = [intl.formatMessage({ id: 'thongtinthu.phieuthu.kiemtra_congno.ma_sv' })];

		return [headers];
	};

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onDownloadTemplate = () => {
		genExcelFile(
			transformDataToExcelFormat(),
			intl.formatMessage({ id: 'thongtinthu.phieuthu.kiemtra_congno.file_mau' }),
		);
	};

	const onFinish = async (values: any) => {
		kiemTraCongNoSinhVienModel(values)
			.then((res: any) => {
				setVisible(false);
			})
			.catch((err: any) => console.log(err));
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.kiemtra_congno.title' })}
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

export default KiemTraCongNoSinhVien;
