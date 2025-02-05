import UploadFile from '@/components/Upload/UploadFile';
import { doiSoatNganHang } from '@/services/TaiChinh/Thu/GiaoDich';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Checkbox, Col, Form, Modal, Row, Spin, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';

const ModalDoiSoatNganHang = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any): void => {
		setLoading(true);
		doiSoatNganHang(values, values?.luuDoiSoat)
			.then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${moment().format('DDMMYYYY')}.xlsx`);
				setVisible(false);
			})
			.catch((err) => console.log(err))
			.finally(() => setLoading(false));
	};

	const onDownloadTemplate = () => {
		genExcelFile([['STT', 'Ngay Giao dich', 'So Tien Giao dich', 'Dien Giai']], 'BIỂU MẪU ĐỐI SOÁT NGÂN HÀNG.xlsx');
	};

	return (
		<Modal
			title='Tra cứu đối soát ngân hàng'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			destroyOnClose
		>
			<Spin spinning={loading}>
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
							<Button icon={<DownloadOutlined />} type='link' onClick={() => onDownloadTemplate()}>
								Tải tập tin mẫu
							</Button>
						</Col>

						<Col span={24}>
							<Form.Item name='luuDoiSoat' valuePropName='checked' initialValue={false}>
								<Checkbox>
									Lưu lịch sử đối soát với các giao dịch thành công{' '}
									<Tooltip title='Dùng để tính tổng tiền thu được trong ngày khi xuất Hóa đơn điện tử'>
										<InfoCircleOutlined />
									</Tooltip>
								</Checkbox>
							</Form.Item>
						</Col>
					</Row>

					<div className='form-footer'>
						<Button type='primary' htmlType='submit' loading={loading}>
							Xác nhận
						</Button>
						<Button onClick={() => setVisible(false)}>Hủy</Button>
					</div>
				</Form>
			</Spin>
		</Modal>
	);
};

export default ModalDoiSoatNganHang;
