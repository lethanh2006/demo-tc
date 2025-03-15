import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGachNo = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { chuyenVienGachNoModel, formSubmiting, record } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any) => {
		const data = {
			...values,
			identityCode: record?.identityCode,
			amount: record?.amount,
			bankName: 'bidv',
			transactionDate: record?.transactionDate,
		};
		chuyenVienGachNoModel(data, getData).then(() => {
			setVisible(false);
		});
	};

	return (
		<Modal
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			title='Xác nhận gạch nợ giao dịch'
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
						alignItems: 'center',
						marginBottom: 12,
					}}
				>
					<div style={{ fontSize: 48 }} className='text-success'>
						<CheckCircleOutlined />
					</div>
					<div style={{ textAlign: 'center' }}>Xác nhận gạch nợ giao dịch?</div>
				</div>
				<div style={{ marginBottom: 24 }}>
					Trong một số trường hợp, phía ngân hàng không thực hiện gọi lệnh gạch nợ về hệ thống, thông tin giao dịch trên
					hệ thống vẫn là &quot;Đang thực hiện&quot; hoặc &quot;Đã hủy&quot;. Sau khi xác nhận tiền đã về ngân hàng,
					chuyên viên kế toán thực hiện <b>Gạch nợ thủ công</b> cho giao dịch tương ứng.
					<br />
					<i style={{ color: 'red' }}>Chú ý: Hãy kiểm tra kỹ đối soát ngân hàng trước khi gạch nợ giao dịch!</i>
				</div>

				<Form.Item label='Ghi chú' name='ghiChu' rules={[...rules.required, ...rules.text, ...rules.length(200)]}>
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

export default ModalGachNo;
