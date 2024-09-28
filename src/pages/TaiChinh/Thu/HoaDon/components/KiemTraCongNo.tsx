import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const KiemTraCongNoSinhVien = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const { kiemTraCongNoSinhVienModel, formSubmiting } = useModel('thu.hoadon');

	const transformDataToExcelFormat = () => {
		const headers = ['Mã sinh viên'];

		return [headers];
	};

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onDownloadTemplate = () => {
		genExcelFile(transformDataToExcelFormat(), 'Biểu mẫu.xlsx');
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
			title='Kiểm tra công nợ sinh viên'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			destroyOnClose
		>
			<Form layout='vertical' onFinish={onFinish} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<Form.Item name='file' label='Tập tin dữ liệu' rules={[...rules.fileRequired]}>
							<UploadFile accept='.xls, .xlsx' drag buttonDescription='Chọn tập tin dữ liệu để nhập vào hệ thống' />
						</Form.Item>
					</Col>
					<Col span={24} style={{ textAlign: 'center', marginTop: 8 }}>
						<i>Sử dụng tập dữ liệu mẫu để việc xử lý được thực hiện nhanh chóng và chính xác</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={onDownloadTemplate}>
							Tải tập tin mẫu
						</Button>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						Lưu lại
					</Button>

					<Button onClick={() => setVisible(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default KiemTraCongNoSinhVien;
