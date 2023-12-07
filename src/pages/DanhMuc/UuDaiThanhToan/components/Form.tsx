import MyDatePicker from '@/components/MyDatePicker';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/SelectKhoanThu';
import { ELoaiUuDaiThanhToan, loaiUuDaiThanhToan } from '@/services/DanhMuc/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Switch } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormUuDaiThanhToan = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('danhmuc.uudai');
	const { title } = props;
	const thoiGianBatDau = Form.useWatch('thoiGianBatDau', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(values)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item name='ma' label='Mã ưu đãi' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Nhập mã ưu đãi' disabled={edit} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='ten' label='Tên ưu đãi' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
							<Input placeholder='Nhập tên ưu đãi' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='loai' label='Loại ưu đãi' rules={[...rules.required]}>
							<Select
								options={Object.values(ELoaiUuDaiThanhToan).map((item) => ({
									key: item,
									value: item,
									label: loaiUuDaiThanhToan[item],
								}))}
								placeholder='Nhập loại ưu đãi'
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='maKhoanThuApDung' label='Loại khoản thu áp dụng' rules={[...rules.required]}>
							<SelectKhoanThu selectMa />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='mucPhiApDung'
							label='Ngưỡng hưởng ưu đãi'
							rules={[...rules.required]}
							tooltip='Nếu sinh viên đóng trước mức phí này thì sẽ được hưởng ưu đãi'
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
					<Col span={24} md={12}>
						<Form.Item
							name='soLuong'
							label='Số lượng'
							rules={[...rules.required]}
							tooltip='Số lượng ưu đãi sinh viên có được khi đóng trước mức phí'
						>
							<InputNumber step={1} min={1} style={{ width: '100%' }} placeholder='Nhập số lượng' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='thoiGianBatDau' label='Thời gian bắt đầu áp dụng' rules={[...rules.required]}>
							<MyDatePicker />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='thoiGianKetThuc'
							label='Thời gian kết thúc'
							rules={[...rules.required, ...rules.sauThoiDiem(thoiGianBatDau, 'Thời gian áp dụng')]}
						>
							<MyDatePicker disabledDate={(cur) => moment(cur).isBefore(thoiGianBatDau)} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='phanTramUuDai'
							label='Giá trị ưu đãi'
							rules={[...rules.required, ...rules.number(100, 0, true)]}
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
					<Col span={24} md={12}>
						<Form.Item name='active' label='Trạng thái hoạt động' valuePropName='checked'>
							<Switch />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='moTa' label='Mô tả' rules={[...rules.text, ...rules.length(5000)]}>
							<Input.TextArea />
						</Form.Item>
					</Col>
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
