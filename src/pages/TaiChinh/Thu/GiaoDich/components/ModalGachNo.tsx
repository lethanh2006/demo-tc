import MyDatePicker from '@/components/MyDatePicker';
import rules from '@/utils/rules';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Col, Form, Input, Modal, Row, Select } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGachNo = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { chuyenVienGachNoModel, formSubmiting, record } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	useEffect(() => {
		if (!visible) resetFieldsForm(form, { transactionDate: moment() });
	}, [visible]);

	const onFinish = (values: any) => {
		const data = {
			...values,
			identityCode: record?.identityCode,
			amount: record?.amount,
			// bankName: 'bidv',
			// transactionDate: record?.transactionDate,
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
					<div style={{ textAlign: 'center', fontSize: 16 }}>
						Xác nhận gạch nợ giao dịch: <b>{record?.identityCode ?? ''}</b>, số tiền:{' '}
						<b>{inputFormat(record?.amount ?? 0)}</b> VND?
					</div>
				</div>
				<div style={{ marginBottom: 12 }}>
					Trong một số trường hợp, phía ngân hàng không thực hiện gọi lệnh gạch nợ về hệ thống, thông tin giao dịch trên
					hệ thống vẫn là &quot;Đang thực hiện&quot; hoặc &quot;Đã hủy&quot;. Sau khi xác nhận tiền đã về ngân hàng,
					chuyên viên kế toán thực hiện <b>Gạch nợ thủ công</b> cho giao dịch tương ứng.
					<br />
				</div>

				<Row gutter={[12, 0]}>
					<Col span={24} md={12}>
						<Form.Item label='Ngân hàng thụ hưởng' name='bankName' rules={[...rules.required]}>
							<Select
								placeholder='Chọn ngân hàng'
								options={[
									{ label: 'bidv', value: 'bidv' },
									{ label: 'agribank', value: 'agribank' },
								]}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							label='Thời gian giao dịch'
							name='transactionDate'
							rules={[...rules.required]}
							initialValue={moment()}
						>
							<MyDatePicker
								showTime={{ showHour: true, showMinute: true, showSecond: true }}
								format='HH:mm:ss DD/MM/YYYY'
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Ghi chú' name='ghiChu' rules={[...rules.required, ...rules.text, ...rules.length(200)]}>
							<Input placeholder='Nhập ghi chú' />
						</Form.Item>
					</Col>
				</Row>
				<i style={{ color: 'red' }}>Chú ý: Hãy kiểm tra kỹ đối soát ngân hàng trước khi gạch nợ giao dịch!</i>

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
