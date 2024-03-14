import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Col, Descriptions, Form, Input, InputNumber, Row } from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormDuToanKinhPhi = (props: { onOk: (val: KeHoachNam.IDuToanKinhPhi) => void; getData: () => void }) => {
	const [form] = Form.useForm();
	const { onOk, getData } = props;
	const { formSubmiting, setVisibleForm, visibleForm, record, putModel, postModel, edit, isView } =
		useModel('kehoachnam.dutoankinhphi');
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const soLuong: number = useWatch('soLuong', form);
	const dinhMuc: number = useWatch('dinhMuc', form);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?.index) form.setFieldsValue(record);
	}, [visibleForm, record?.index]);

	const onFinish = async (values: KeHoachNam.IDuToanKinhPhi) => {
		if (!recKeHoachHoatDong?._id) {
			onOk(values);
		} else {
			if (edit) {
				putModel(record?._id ?? '', values, getData)
					.then()
					.catch((err) => console.log(err));
			} else {
				postModel({ ...values, keHoachHoatDongNamId: recKeHoachHoatDong?._id }, getData)
					.then()
					.catch((err) => console.log(err));
			}
		}
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				{isView ? (
					<>
						<Descriptions column={{ xs: 1, sm: 1, md: 2 }}>
							<Descriptions.Item label='Tên kế hoạch chuyên môn'>{record?.hoatDong ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Đơn vị tính'>{record?.donViTinh ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Số lượng'>{record?.soLuong ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Định mức (VNĐ)'>{inputFormat(record?.dinhMuc) ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Thành tiền (VNĐ)'>
								{inputFormat((record?.dinhMuc ?? 0) * (record?.soLuong ?? 0))}
							</Descriptions.Item>
							<Descriptions.Item label='Ghi chú' span={2}>
								{record?.ghiChu ?? '--'}
							</Descriptions.Item>
						</Descriptions>
					</>
				) : (
					<>
						<Col xs={24}>
							<Form.Item name='hoatDong' label='Hoạt động' rules={[...rules.required]}>
								<Input placeholder='Nhập hoạt động' />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item name='donViTinh' label='Đơn vị tính'>
								<Input placeholder='Nhập đơn vị tính' />
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item name='soLuong' label='Số lượng' rules={[...rules.required]}>
								<InputNumber
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập số lượng'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item name='dinhMuc' label='Định mức (VNĐ)' rules={[...rules.required]}>
								<InputNumber
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập định mức'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item label='Thành tiền (VNĐ)'>
								<Input value={soLuong && dinhMuc ? inputFormat(soLuong * dinhMuc) : 0} disabled />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item name='ghiChu' label='Ghi chú'>
								<Input.TextArea placeholder='Nhập ghi chú' rows={3} />
							</Form.Item>
						</Col>
					</>
				)}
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
	);
};

export default FormDuToanKinhPhi;
