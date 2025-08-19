import MyDatePicker from '@/components/MyDatePicker';
import SelectSinhVienDebounce from '@/pages/DaoTao/SinhVien/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectDotThu from '../../DotThu/components/Select';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';

const FormChiTietThu = (props: {
	isDotThuCoDinh?: boolean;
	getData?: () => void;
	title?: string;
	[key: string]: any;
}) => {
	const [form] = Form.useForm();
	const { record: recDotThu } = useModel('thu.dotthu');
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('thu.hoadon');
	const { danhSach: danhSachSinhVien, setRecord: setSinhVien } = useModel('daotao.sinhvien');
	const { title = '', getData, isDotThuCoDinh = false } = props;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		else form.setFieldsValue({ idDotThu: recDotThu?._id });
	}, [record?._id, visibleForm]);

	const onFinish = async (values: HoaDon.IRecord) => {
		const payload: any = {
			...record,
			...values,
		};

		if (edit) {
			delete payload.billItems;
			putModel(record?._id ?? '', payload, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			payload.idDotThu = isDotThuCoDinh ? recDotThu?._id : values.idDotThu;
			postModel(payload, getData)
				.then()
				.catch((er) => console.log(er));
		}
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
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()} ${record?.identityCode ?? ''}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={12}>
						{isDotThuCoDinh ? (
							<Form.Item label='Đợt thu'>
								<Input disabled value={recDotThu?.tenDot} />
							</Form.Item>
						) : (
							<Form.Item name='idDotThu' label='Đợt thu' rules={[...rules.required]}>
								<SelectDotThu disabled={edit} />
							</Form.Item>
						)}
					</Col>
					<Form.Item name='userFullname' hidden />
					<Col span={12}>
						<Form.Item name='userSsoId' label='Sinh viên' rules={[...rules.required]}>
							<SelectSinhVienDebounce onChange={onChangeSinhVien} disabled={edit} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='userCode'
							label='Mã sinh viên'
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder='Nhập mã sinh viên' disabled={edit} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='userEmail' label='Địa chỉ email' rules={[...rules.email]}>
							<Input placeholder='Địa chỉ email' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='userPhone' label='Số điện thoại' rules={[...rules.soDienThoai]}>
							<Input placeholder='Số điện thoại' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='ngayHetHanThanhToan' label='Ngày hết hạn thanh toán'>
							<MyDatePicker />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='billItems'
							label='Chi tiết thanh toán'
							rules={!record?._id ? [...rules.required] : undefined}
						>
							<FormItemHoaDonChiTiet getData={getData} />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='ghiChu' label='Ghi chú phiếu thu' rules={[...rules.text, ...rules.length(250)]}>
							<Input placeholder='Nhập ghi chú' />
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
