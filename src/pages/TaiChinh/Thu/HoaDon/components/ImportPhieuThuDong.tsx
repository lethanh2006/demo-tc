import UploadFile from '@/components/Upload/UploadFile';
import { exportBieuMauCloseBill } from '@/services/TaiChinh/Thu/HoaDon';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Modal, Row } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ImportCloseBill = (props: { visible: boolean; setVisible: (val: boolean) => void; getData: () => void }) => {
	const { visible, setVisible, getData } = props;
	const [form] = Form.useForm();
	const { importCloseBillModel, formSubmiting } = useModel('thu.hoadon');

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onDownloadTemplate = () => {
		try {
			exportBieuMauCloseBill().then((res: any) => fileDownload(res.data, 'File biểu mẫu.xlsx'));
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
			title='Đóng phiếu thu theo danh sách'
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

export default ImportCloseBill;
