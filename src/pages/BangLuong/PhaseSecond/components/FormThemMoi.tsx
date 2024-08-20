import { useEffect } from 'react';
import { useModel } from '@@/plugin-model/useModel';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';

interface IProps {
	getData?: () => void;
}

const FormThemMoi = (props: IProps) => {
	const { record, visibleForm, setVisibleForm, isView, edit, putModel, postModel } = useModel(
		'tochucnhansu.bangluongphasesecond',
	);

	const [form] = Form.useForm();

	const onFinish = async (values: any) => {
		try {
			if (edit) {
				putModel(
					record?._id ?? '',
					{
						...values,
					},
					() => {
						if (props?.getData) props?.getData();
					},
				);
			} else {
				postModel({ ...values }, () => {
					if (props?.getData) props?.getData();
				});
			}
		} catch (e) {
			console.log(e);
		}
	};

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
			<Form form={form} layout={'vertical'} onFinish={onFinish}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label={'Mã cán bộ'} name={'maCanBo'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Họ và tên'} name={'hoTen'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Đơn vị'} name={'tenDonVi'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Phụ cấp ăn trưa'} name={'tienPhuCapAnTrua'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Phụ cấp tăng thêm'} name={'tienPhuCapTangThem'}>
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
					<Col span={12}>
						<Form.Item label={'Thu nhập khác'} name={'thuNhapKhac'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Thuế TNCN'} name={'thueTNCN'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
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
