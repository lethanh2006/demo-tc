import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormNguonChi = (props: any) => {
	const { title } = props;
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('chi.nguonchi');

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: NguonChi.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, kichHoat: true })
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='ten'
							label='Tên nguồn chi'
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder='Tên nguồn chi' />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='ma' label='Mã nguồn chi' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Mã nguồn chi' />
						</Form.Item>
					</Col>

					<Col xs={24}>
						<Form.Item name='moTa' label='Mô tả' rules={[...rules.text, ...rules.length(1000)]}>
							<Input.TextArea placeholder='Nhập mô tả' />
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit ? 'Thêm nguồn chi' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Đóng</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormNguonChi;
