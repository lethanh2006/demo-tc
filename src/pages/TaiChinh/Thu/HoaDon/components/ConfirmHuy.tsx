import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ConfirmHuyHoaDon = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { dongHoaDonModel, record, formSubmiting } = useModel('thu.hoadon');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [record?._id, visible]);

	const onFinish = (values: any) => {
		if (record?._id) {
			dongHoaDonModel(record._id, values).then(() => {
				if (getData) getData();
				setVisible(false);
			});
		}
	};

	return (
		<Modal visible={visible} onCancel={() => setVisible(false)} footer={null} width={600} title='Đóng phiếu thu'>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
						alignItems: 'center',
						marginBottom: 24,
					}}
				>
					<div style={{ color: 'orange', fontSize: 48 }}>
						<ExclamationCircleFilled />
					</div>
					<div style={{ textAlign: 'center' }}>
						<b>Xác nhận đóng phiếu thu này?</b>
						<br />
						Lưu ý: Nếu phiếu thu đã thanh toán (đủ hoặc một phần), thì số tiền thanh toán sẽ được <b>Hoàn trả</b> vào Số
						dư ví
					</div>
				</div>

				<Form.Item label='Ghi chú' name='ghiChu' rules={[...rules.text, ...rules.length(200)]}>
					<Input placeholder='Nhập ghi chú' />
				</Form.Item>
				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
						Xác nhận
					</Button>
					<Button onClick={() => setVisible(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmHuyHoaDon;
