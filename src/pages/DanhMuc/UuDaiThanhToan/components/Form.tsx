import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Switch } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormUuDaiThanhToan = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('danhmuc.uudai');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { title, getData } = props;
	const tuDong = Form.useWatch('tuDong', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		if (edit) {
			putModel(record?._id ?? '', values, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			const prefix = recNamHoc?.ma.slice(-2);
			await postModel({ ...values, ma: `${prefix}_${values.ma}`, maNamHoc: recNamHoc?.ma }, getData)
				.then()
				.catch((er) => console.log(er));
		}
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label='Năm học'>
							<Input value={recNamHoc?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='ma' label='Mã ưu đãi' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Nhập mã ưu đãi' disabled={edit} prefix={edit ? '' : `${recNamHoc?.ma.slice(-2)}_`} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='ten' label='Tên ưu đãi' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
							<Input placeholder='Nhập tên ưu đãi' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='maKhoanThuApDung' label='Loại khoản thu áp dụng' rules={[...rules.required]}>
							<SelectKhoanThu selectMa />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='phanTramUuDai'
							label='Giá trị ưu đãi'
							rules={[...rules.required, ...rules.float(100, 0, 1)]}
						>
							<InputNumber
								style={{ width: '100%' }}
								min={0}
								max={100}
								addonAfter='%'
								placeholder='Nhập giá trị ưu đãi (tỉ lệ phần trăm)'
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='moTa' label='Mô tả' rules={[...rules.text, ...rules.length(500)]}>
							<Input.TextArea />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='active' label='Trạng thái hoạt động' valuePropName='checked' initialValue={false}>
							<Switch />
						</Form.Item>
					</Col>
					{/* <Col span={24} md={12}>
						<Form.Item name='tuDong' label='Tự động thêm ưu đãi khi sinh viên nộp tiền' valuePropName='checked'>
							<Switch />
						</Form.Item>
					</Col> */}
					{/* {!!tuDong ? (
						<Col span={24} md={12}>
							<Form.Item
								name='mucPhiApDung'
								label='Ngưỡng hưởng ưu đãi'
								rules={[...rules.required]}
								tooltip='Nếu sinh viên nộp trước mức phí này thì sẽ được hưởng ưu đãi'
							>
								<InputNumber
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder='Nhập ngưỡng hưởng ưu đãi'
									addonAfter='VND'
									min={0}
								/>
							</Form.Item>
						</Col>
					) : null} */}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormUuDaiThanhToan;
