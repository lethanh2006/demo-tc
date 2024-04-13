import { useEffect } from 'react';
import { useModel } from '@@/plugin-model/useModel';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';

const FormThemMoi = () => {
	const { record, visibleForm, setVisibleForm, isView, edit } = useModel('tochucnhansu.bangluongphasesecond');
	const [form] = Form.useForm();

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, canBo: record?.maCanBo });
	}, [record, visibleForm]);

	return (
		<Card
			title={`${!edit ? 'Chi tiết' : 'Chỉnh sửa'} bảng lương ${record?.thang ? `tháng ${record?.thang}` : ''} ${
				record?.nam ? `năm ${record?.nam}` : ''
			}`}
		>
			<Form form={form} layout={'vertical'}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label={'Mã cán bộ'} name={'maCanBo'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Họ và tên'} name={'maCanBo'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Đơn vị'} name={'maCanBo'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Phụ cấp ăn trưa'} name={'tienPhuCapAnTrua'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Mức tạm ứng tiền phụ cấp tăng thêm'} name={'tienPhuCapTangThem'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Phụ cấp học viện'} name={'tienPhuCapHocVien'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Phụ cấp quy chế, khoán'} name={'tienPhuCapQuyCheKhoan'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Tổng tiền'} name={'tongTien'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
				</Row>
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					{!isView && (
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							{!edit ? 'Thêm mới ' : 'Lưu lại'}
						</Button>
					)}
					<Button
						onClick={() => {
							setVisibleForm(false);
							resetFieldsForm(form);
						}}
					>
						Đóng
					</Button>
				</div>
			</Form>
		</Card>
	);
};
export default FormThemMoi;
