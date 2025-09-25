import MyDatePicker from '@/components/MyDatePicker';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { Col, Form, Input, Row, Select } from 'antd';

const FormGachNoThuCong = () => {
	return (
		<>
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
						initialValue={dayjs()}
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
		</>
	);
};

export default FormGachNoThuCong;
