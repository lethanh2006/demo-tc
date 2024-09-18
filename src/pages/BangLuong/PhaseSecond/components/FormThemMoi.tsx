import { useEffect } from 'react';
import { useModel } from '@@/plugin-model/useModel';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import phucapantrua from '@/models/tochucnhansu/phucap/phucapantrua';

interface IProps {
	getData?: () => void;
}

const FormThemMoi = (props: IProps) => {
	const { record, visibleForm, setVisibleForm, isView, edit, putModel, postModel } = useModel(
		'tochucnhansu.bangluongphasesecond',
	);

	const [form] = Form.useForm();

	const tienPhuCapAnTrua = Form.useWatch('tienPhuCapAnTrua', form);
	const tienPhuCapTangThem = Form.useWatch('tienPhuCapTangThem', form);
	const tienPhuCapHocVien = Form.useWatch('tienPhuCapHocVien', form);
	const tienPhuCapQuyCheKhoan = Form.useWatch('tienPhuCapQuyCheKhoan', form);
	const thuNhapKhac = Form.useWatch('thuNhapKhac', form);
	const thueTNCN = Form.useWatch('thueTNCN', form);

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
		if (thueTNCN !== undefined) {
			form.setFieldsValue({
				tongTien:
					(tienPhuCapAnTrua ?? 0) +
					(tienPhuCapTangThem ?? 0) +
					(tienPhuCapHocVien ?? 0) +
					(tienPhuCapQuyCheKhoan ?? 0) -
					(thueTNCN ?? 0),
			});
		}
	}, [tienPhuCapAnTrua, tienPhuCapTangThem, tienPhuCapHocVien, tienPhuCapQuyCheKhoan, thueTNCN]);


	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({
			...record,
			canBo: record?.maCanBo,
			tongPhuCap: (record?.tongTien ?? 0) + (record?.thueTNCN ?? 0),
		});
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
						<Form.Item label={'Thực lĩnh'} name={'tongTien'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} parser={inputParse} disabled />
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
          {isView&&<Col span={12}>
            <Form.Item label={'Tổng tiền phụ cấp'} name={'tongPhuCap'}>
              <InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
            </Form.Item>
          </Col>}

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
