import { ESettingKey } from '@/services/base/constant';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Checkbox, Col, Form, Modal, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalCauHinh = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const { getByKeyModel, updateSettingModel, formSubmiting, loading } = useModel('tienich.caidat');

	useEffect(() => {
		if (visible)
			getByKeyModel(ESettingKey.THONG_TIN_THANH_TOAN)
				.then((value) => form.setFieldsValue(value))
				.catch((er) => console.log(er));
		else resetFieldsForm(form);
	}, [visible]);

	const onFinish = (value: Setting.IThongTinThanhToan) => {
		updateSettingModel({ key: ESettingKey.THONG_TIN_THANH_TOAN, value })
			.then(() => setVisible(false))
			.catch((er) => console.log(er));
	};

	return (
		<Modal title='Cấu hình xuất hóa đơn tự động' visible={visible} onCancel={() => setVisible(false)} footer={null}>
			<Spin spinning={loading}>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item name='guiThongBaoHoaDon' valuePropName='checked' initialValue={false}>
								<Checkbox>Gửi thông báo hóa đơn</Checkbox>
							</Form.Item>
						</Col>
						<Form.Item name='maNganHang' hidden />
						<Form.Item name='tienToTaiKhoan' hidden />
						<Form.Item name='urlHuongDanThanhToan' hidden />
					</Row>

					<div className='form-footer'>
						<Button type='primary' htmlType='submit' loading={formSubmiting}>
							Lưu lại
						</Button>
					</div>
				</Form>
			</Spin>
		</Modal>
	);
};

export default ModalCauHinh;
