import { Button, Card, Checkbox, Col, DatePicker, Divider, Form, Input, Row, Select } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';
import { useEffect, useState } from 'react';
import type { RangePickerProps } from 'antd/lib/date-picker';
import rules from '@/utils/rules';
import { CloseOutlined, ArrowUpOutlined, ArrowDownOutlined, PlusOutlined } from '@ant-design/icons';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { toISOString } from '@/utils/utils';

const FormDotQuyTrinh = () => {
	const { postModel, getModel, edit, record, putModel, setVisibleForm } = useModel('quytrinh.dotquytrinh');
	const { record: recordQuyTrinh } = useModel('quytrinh.quanlyquytrinh');
	const [form] = Form.useForm();
	const [startDate, setStartDate] = useState<any>();
	const [endDate, setEndDate] = useState<any>();
	const onFinish = async (values: any) => {
		try {
			const payload = {
				...values,
				thoiGianBatDau: moment(values?.thoiGianBatDau).toISOString(),
				thoiGianKetThuc: moment(values?.thoiGianKetThuc).toISOString(),
				quyTrinhId: recordQuyTrinh?._id,
				danhSachCauHinhThoiGianDot: values?.danhSachCauHinhThoiGianDot?.map((item: any) => ({
					...item,
					thoiGianBatDau: toISOString(item.thoiGian[0]),
					thoiGianKetThuc: toISOString(item.thoiGian[1]),
					thoiGian: undefined,
				})),
			};
			if (edit) {
				putModel(record?._id ?? '', payload, () => {
					getModel({ quyTrinhId: recordQuyTrinh?._id });
				});
			} else {
				postModel(payload, () => {
					getModel({ quyTrinhId: recordQuyTrinh?._id });
				});
			}
		} catch (e) {
			console.log(e);
		}
	};
	const disabledDate: RangePickerProps['disabledDate'] = (current) => {
		// Can not select days before today and today
		return current && endDate && moment(current).isAfter(endDate);
	};
	const disabledEndDate: RangePickerProps['disabledDate'] = (current) => {
		// Can not select days before today and today
		return current && startDate && moment(current).isBefore(startDate);
	};
	useEffect(() => {
		if (record && edit) {
			form.setFieldsValue({
				...record,
				thoiGianBatDau: moment(record?.thoiGianBatDau),
				thoiGianKetThuc: moment(record?.thoiGianKetThuc),
				danhSachCauHinhThoiGianDot: record?.danhSachCauHinhThoiGianDot?.map((item: any) => ({
					...item,
					thoiGian: [moment(record.thoiGianBatDau), moment(record.thoiGianKetThuc)],
				})),
			});
		}
	}, [record, edit]);
	return (
		<Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
			<Form onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={16}>
					<Col span={24}>
						<Form.Item name={'ten'} label={'Tên đợt'} rules={[...rules.required, ...rules.length(200)]}>
							<Input placeholder={'Nhập tên đợt'} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name={'thoiGianBatDau'} label={'Thời gian bắt đầu'} rules={[...rules.required]}>
							<DatePicker
								style={{ width: '100%' }}
								disabledDate={disabledDate}
								onChange={(val) => {
									setStartDate(val);
								}}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name={'thoiGianKetThuc'} label={'Thời gian kết thúc'} rules={[...rules.required]}>
							<DatePicker
								style={{ width: '100%' }}
								disabledDate={disabledEndDate}
								onChange={(val) => {
									setEndDate(val);
								}}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<div style={{ marginBottom: 4, display: 'flex', alignItems: 'center' }}>
							{/* <div style={{ marginRight: 4, color: '#ff4d4f' }}>*</div> */}
							<div>Danh sách cấu hình thời gian đợt</div>
						</div>
						<Form.List
							name='danhSachCauHinhThoiGianDot'
							// rules={[
							// 	{
							// 		validator: async (_, danhSachCauHinhThoiGianDot) => {
							// 			if (!danhSachCauHinhThoiGianDot || danhSachCauHinhThoiGianDot.length < 1) {
							// 				return Promise.reject(new Error('Ít nhất mốc thời gian'));
							// 			}
							// 		},
							// 	},
							// ]}
						>
							{(fields, { add, remove, move }, { errors }) => (
								<>
									{fields.map((field, index) => (
										<Row gutter={[10, 0]} key={field.key}>
											<Col span={12}>
												<Form.Item
													{...field}
													label='Bước'
													name={[index, 'maBuoc']}
													validateTrigger={['onChange', 'onBlur']}
													rules={[...rules.required]}
												>
													<Select
														options={recordQuyTrinh?.danhSachBuocXuLy?.map((item) => ({
															value: item.ma,
															label: item.ten,
														}))}
														placeholder='Chọn bước'
													/>
												</Form.Item>
											</Col>
											<Col span={12}>
												<Form.Item
													{...field}
													label='Thời gian'
													name={[index, 'thoiGian']}
													validateTrigger={['onChange', 'onBlur']}
													rules={[...rules.required]}
												>
													<MyDateRangePicker placeholder={['Từ ngày', 'đến ngày']} format={'DD/MM/YYYY'} />
												</Form.Item>
											</Col>
											<Col span={12}>
												<Form.Item
													{...field}
													name={[index, 'guiThongBao']}
													valuePropName='checked'
													validateTrigger={['onChange', 'onBlur']}
												>
													<Checkbox>Tự động gửi thông báo khi tới thời gian</Checkbox>
												</Form.Item>
											</Col>
											<Col span={12}>
												<Button icon={<CloseOutlined />} type='link' danger onClick={() => remove(field.name)} />
												<Button
													disabled={index === 0}
													icon={<ArrowUpOutlined />}
													type='link'
													onClick={() => move(index, index - 1)}
												/>

												<Button
													disabled={index === fields.length - 1}
													icon={<ArrowDownOutlined />}
													type='link'
													onClick={() => move(index, index + 1)}
												/>
											</Col>
											<Col span={24}>
												<Divider type='horizontal' style={{ margin: 0 }} />
											</Col>
										</Row>
									))}
									<Form.Item>
										<Button type='dashed' onClick={() => add()} style={{ width: '100%' }} icon={<PlusOutlined />}>
											Thêm giá trị
										</Button>
										<Form.ErrorList errors={errors} />
									</Form.Item>
								</>
							)}
						</Form.List>
					</Col>
					<Col span={24}>
						<Form.Item>
							<div style={{ display: 'flex', justifyContent: 'center' }}>
								<Button type={'primary'} htmlType={'submit'} style={{ marginRight: 8 }}>
									{edit ? 'Lưu' : 'Thêm mới'}
								</Button>
								<Button
									onClick={() => {
										setVisibleForm(false);
									}}
								>
									Đóng
								</Button>
							</div>
						</Form.Item>
					</Col>
				</Row>
			</Form>
		</Card>
	);
};
export default FormDotQuyTrinh;
