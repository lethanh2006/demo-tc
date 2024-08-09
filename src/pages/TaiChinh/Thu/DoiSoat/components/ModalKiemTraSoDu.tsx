import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalKiemTraSoDu = (props: { visible: boolean; onCancel: () => void }) => {
	const { visible, onCancel } = props;
	const { formSubmiting, kemTraSoSuSinhVienModel } = useModel('thu.doisoat');
	const [form] = Form.useForm();

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onExportTemplate = () => {
		genExcelFile([['Mã sinh viên']], 'Biểu mẫu kiểm tra số dư.xlsx');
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
			title='Kiểm tra số dư sinh viên'
			visible={visible}
			onCancel={onCancel}
			footer={null}
			maskClosable={false}
			width={600}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item name='file' label='Tập tin' rules={[...rules.fileRequired]}>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px' }}>
						<i>Sử dụng tập dữ liệu mẫu để việc xử lý được thực hiện nhanh chóng và chính xác</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => onExportTemplate()}>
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

export default ModalKiemTraSoDu;
