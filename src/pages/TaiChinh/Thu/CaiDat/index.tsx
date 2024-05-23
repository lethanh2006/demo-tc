import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { ESettingKey, unitPrefix } from '@/services/base/constant';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const CauHinhThongTinThanhToanPage = () => {
	const { getByKeyModel, updateSettingModel, formSubmiting, loading, settings } = useModel('tienich.caidat');
	const [form] = Form.useForm();

	useEffect(() => {
		getByKeyModel(ESettingKey.THONG_TIN_THANH_TOAN)
			.then((value) => form.setFieldsValue(value))
			.catch((er) => console.log(er));
	}, []);

	const onFinish = (value: Setting.IThongTinThanhToan) => {
		updateSettingModel({ key: ESettingKey.THONG_TIN_THANH_TOAN, value }).catch((er) => console.log(er));
	};

	return (
		<Card title='Cấu hình thông tin thanh toán'>
			<Spin spinning={loading}>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={[12, 0]}>
						<Col span={24} md={8}>
							<Form.Item
								name='maNganHang'
								label='Mã ngân hàng'
								rules={[...rules.required, ...rules.length(10), ...rules.text]}
								tooltip='Mã ngân hàng sử dụng để tạo mã VietQR'
							>
								<Input placeholder='Nhập mã ngân hàng' />
							</Form.Item>
						</Col>

						<Col span={24} md={8}>
							<Form.Item
								name='tienToTaiKhoan'
								label={`Mã số tài khoản của ${unitPrefix}`}
								rules={[...rules.required, ...rules.length(15), ...rules.text]}
								tooltip='Tiền tố tài khoản ngân hàng'
							>
								<Input placeholder='Nhập tiền tố số tài khoản' />
							</Form.Item>
						</Col>

						<Col span={24}>
							<FormItemUrlOrUpload
								form={form}
								accept='.pdf'
								field='urlHuongDanThanhToan'
								label='Hướng dẫn thanh toán'
								initValue={settings[ESettingKey.THONG_TIN_THANH_TOAN]?.urlHuongDanThanhToan}
							/>
						</Col>
					</Row>

					<div className='form-footer'>
						<Button type='primary' htmlType='submit' loading={formSubmiting}>
							Lưu lại
						</Button>
					</div>
				</Form>
			</Spin>
		</Card>
	);
};

export default CauHinhThongTinThanhToanPage;
