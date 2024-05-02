import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Empty, Form, Input, Modal } from 'antd';
import { useModel } from 'umi';

const ModalAcceptRefund = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { xacNhanHoanTienModel, selectedIds, formSubmiting } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	const onFinish = (values: any) => {
		if (selectedIds?.length) {
			xacNhanHoanTienModel({ identityCodeList: selectedIds, ...values }).then(() => {
				resetFieldsForm(form);
				setVisible(false);
				if (getData) getData();
			});
		}
	};

	return (
		<Modal visible={visible} onCancel={() => setVisible(false)} footer={null} width={600} title='Xác nhận hoàn tiền'>
			{!selectedIds?.length ? (
				<Empty description='Chưa chọn giao dịch hoàn tiền nào' />
			) : (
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
						<div style={{ fontSize: 48 }} className='text-success'>
							<CheckCircleOutlined />
						</div>
						<div style={{ textAlign: 'center' }}>
							Xác nhận hoàn tiền cho <b>{selectedIds.length}</b> giao dịch?
						</div>
						<div>
							<i style={{ color: 'red' }}>Chú ý: Sau khi hoàn, số tiền sẽ được cộng vào số dư ví của sinh viên</i>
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
			)}
		</Modal>
	);
};

export default ModalAcceptRefund;
