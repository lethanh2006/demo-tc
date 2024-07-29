import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalImportSoDu = (props: { visible: boolean; onCancel: () => void; onOk: () => void }) => {
	const { visible, onCancel, onOk } = props;
	const { formSubmiting, importSoDuSinhVienModel, exportDoiSoatModel } = useModel('thu.doisoat');
	const [form] = Form.useForm();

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
			title='Nhập danh sách sinh viên rút tiền'
			visible={visible}
			onCancel={onCancel}
			footer={null}
			maskClosable={false}
			width={600}
		>
			<div className='fw500' style={{ marginBottom: 12 }}>
				Thực hiện rút tiền, gạch số dư cho sinh viên theo danh sách. Tải tập tin mẫu, lựa chọn sinh viên cần rút tiền và
				nhập số tiền cần rút cho từng sinh viên.
			</div>

			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item name='file' label='Tập tin' rules={[...rules.fileRequired]}>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px', maxWidth: 400 }}>
						<i>Sử dụng tập dữ liệu mẫu để việc xử lý được thực hiện nhanh chóng và chính xác</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => exportDoiSoatModel()}>
							Tải tập tin mẫu
						</Button>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						Thực hiện
					</Button>
					<Button onClick={() => onCancel()}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalImportSoDu;
