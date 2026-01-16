import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { ESettingKey, unitPrefix } from '@/services/base/constant';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const CauHinhThongTinThanhToanPage = () => {
	const { getByKeyModel, updateSettingModel, formSubmiting, loading, settings } = useModel('tienich.caidat');
	const [form] = Form.useForm();
	const intl = useIntl();

	useEffect(() => {
		getByKeyModel(ESettingKey.THONG_TIN_THANH_TOAN)
			.then((value) => form.setFieldsValue(value))
			.catch((er) => console.log(er));
	}, []);

	const onFinish = (value: Setting.IThongTinThanhToan) => {
		updateSettingModel({ key: ESettingKey.THONG_TIN_THANH_TOAN, value }).catch((er) => console.log(er));
	};

	return (
		<Card title={intl.formatMessage({ id: 'thongtinthu.caidat.title' })}>
			<Spin spinning={loading}>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={[12, 0]}>
						<Col span={24} md={8}>
							<Form.Item
								name='maNganHang'
								label={intl.formatMessage({ id: 'thongtinthu.caidat.manganhang' })}
								rules={[...rules.required, ...rules.length(10), ...rules.text]}
								tooltip={intl.formatMessage({ id: 'thongtinthu.caidat.tooltipmanganhang' })}
							>
								<Input placeholder={intl.formatMessage({ id: 'thongtinthu.caidat.nhapmanganhang' })} />
							</Form.Item>
						</Col>

						<Col span={24} md={8}>
							<Form.Item
								name='tienToTaiKhoan'
								label={intl.formatMessage({ id: 'thongtinthu.caidat.masotaikhoan' }, { prefix: unitPrefix })}
								rules={[...rules.required, ...rules.length(15), ...rules.text]}
								tooltip={intl.formatMessage({ id: 'thongtinthu.caidat.tooltiptiento' })}
							>
								<Input placeholder={intl.formatMessage({ id: 'thongtinthu.caidat.nhaptiento' })} />
							</Form.Item>
						</Col>

						<Col span={24}>
							<FormItemUrlOrUpload
								form={form}
								accept='.pdf'
								field='urlHuongDanThanhToan'
								label={intl.formatMessage({ id: 'thongtinthu.caidat.huongdanthanhtoan' })}
								initValue={settings[ESettingKey.THONG_TIN_THANH_TOAN]?.urlHuongDanThanhToan}
							/>
						</Col>
					</Row>

					<div className='form-footer'>
						<Button type='primary' htmlType='submit' loading={formSubmiting}>
							{intl.formatMessage({ id: 'global.button.luulai' })}
						</Button>
					</div>
				</Form>
			</Spin>
		</Card>
	);
};

export default CauHinhThongTinThanhToanPage;
