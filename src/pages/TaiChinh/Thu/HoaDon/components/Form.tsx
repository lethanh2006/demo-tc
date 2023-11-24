import SelectSinhVienDebounce from '@/pages/DaoTao/SinhVien/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';

const FormChiTietThu = (props: any) => {
	const [form] = Form.useForm();
	const { postModel, putModel, getModel, record, edit, setVisibleForm, formSubmiting, visibleForm } =
		useModel('thu.hoadon');
	const { danhSach: danhSachSinhVien, setRecord: setSinhVien } = useModel('daotao.sinhvien');
	const title: string = props.title;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: HoaDon.IRecord) => {
		const payload: any = {
			...record,
			...values,
		};

		payload.billItems?.forEach((item: HoaDon.IBillItem, index: number) => {
			payload.billItems[index].nguonThu = item?.nguonThu?._id;
			payload.billItems[index].khoanThu = item?.productId;
			payload.billItems[index].mucThu = item?.priceId;
		});

		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, getModel)
				.then()
				.catch((er) => console.log(er));
	};

	const onChangeSinhVien = (ssoId: any) => {
		const sinhVien = danhSachSinhVien.find((item) => item.ssoId === ssoId);
		setSinhVien(sinhVien);
		form.setFieldsValue({
			userCode: sinhVien?.ma,
			userEmail: sinhVien?.email,
			userPhone: sinhVien?.soDienThoai,
			userFullname: sinhVien?.ten,
		});
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Form.Item name='userFullname' hidden />
					<Col xs={12}>
						<Form.Item name='userSsoId' label='Sinh viên' rules={[...rules.required]}>
							<SelectSinhVienDebounce onChange={onChangeSinhVien} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='userCode' label='Mã' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Nhập mã' />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='userEmail' label='Địa chỉ email' rules={[...rules.email]}>
							<Input placeholder='Địa chỉ email' />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='userPhone' label='Số điện thoại' rules={[...rules.soDienThoai]}>
							<Input placeholder='Số điện thoại' />
						</Form.Item>
					</Col>

					<Col xs={24}>
						<Form.Item name='billItems' label='Chi tiết' rules={[...rules.required]}>
							<FormItemHoaDonChiTiet />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='moTa' label='Mô tả'>
							<Input.TextArea rows={3} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới ' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormChiTietThu;
