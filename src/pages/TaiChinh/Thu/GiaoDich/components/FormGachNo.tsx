import MyDatePicker from '@/components/MyDatePicker';
import SelectHinhThucThanhToan from '@/pages/DanhMuc/HinhThucThanhToan/components/Select';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { Col, Form, Input, Row } from 'antd';
import { useIntl } from 'umi';

const FormGachNoThuCong = () => {
	const intl = useIntl();
	return (
		<>
			<Row gutter={[12, 0]}>
				<Col span={24} md={12}>
					<Form.Item
						label={intl.formatMessage({ id: 'thongtinthu.giaodich.modalgachno.nganhang' })}
						name='bankName'
						rules={[...rules.required]}
					>
						<SelectHinhThucThanhToan selectCode />
					</Form.Item>
				</Col>
				<Col span={24} md={12}>
					<Form.Item
						label={intl.formatMessage({ id: 'thongtinthu.giaodich.modalgachno.thoigiangd' })}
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
					<Form.Item
						label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.ghichu' })}
						name='ghiChu'
						rules={[...rules.required, ...rules.text, ...rules.length(200)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.nhapghichu' })} />
					</Form.Item>
				</Col>
			</Row>

			<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.giaodich.modalgachno.notekiemtraky' })}</i>
		</>
	);
};

export default FormGachNoThuCong;
