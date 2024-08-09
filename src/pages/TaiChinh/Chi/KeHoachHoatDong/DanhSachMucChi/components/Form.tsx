import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormMucChi = (props: any) => {
	const { title, getData } = props;
	const [form] = Form.useForm();
	const { record: recChi } = useModel('kehoachnam.chikehoachhoatdong');
	const { formSubmiting, setVisibleForm, visibleForm, record, edit, isView, putModel, postModel } =
		useModel('kehoachnam.danhsachchi');

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?.index) form.setFieldsValue(record);
	}, [visibleForm, record?.index]);

	const onFinish = async (values: KeHoachNam.IDanhSachChi) => {
		const data = {
			...values,
			doiTuong: values.doiTuong ?? '',
		};
		if (edit) {
			putModel(record?._id ?? '', data, getData)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...data, chiKeHoachHoatDongId: recChi?._id }, getData)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24} md={12}>
						<Form.Item name='mucChi' label='Mức chi' rules={[...rules.required]}>
							<Input placeholder='Nhập mức chi' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='trinhDo' label='Trình độ'>
							<Input placeholder='Nhập trình độ' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='hinhThuc' label='Hình thức'>
							<Input placeholder='Nhập hình thức' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='tinhChat' label='Tính chất'>
							<Input placeholder='Nhập tính chất' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='doiTuong' label='Đối tượng'>
							<Input placeholder='Nhập đối tượng' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='donVi' label='Đơn vị'>
							<Input placeholder='Nhập đơn vị' />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='dinhMuc' label='Định mức' rules={[...rules.required, ...rules.number(undefined, 0)]}>
							<InputNumber
								style={{ width: '100%' }}
								formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								addonAfter='VNĐ'
								placeholder='Nhập định mức'
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='ghiChu' label='Ghi chú'>
							<Input.TextArea rows={3} placeholder='Nhập ghi chú' />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					{!isView ? (
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{!record?.index ? 'Thêm mới ' : 'Lưu lại'}
						</Button>
					) : null}
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormMucChi;
