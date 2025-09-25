import MyDatePicker from '@/components/MyDatePicker';
import SelectSinhVienDebounce from '@/pages/DaoTao/SinhVien/Select';
import {
	colorTransactionType,
	ETransactionPaymentType,
	ETransactionType,
	transactionPaymentLabel,
	transactionType,
} from '@/services/TaiChinh/constant';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Tag } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormGiaoDich = (props: { title?: string; idDotThu?: string; [key: string]: any }) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('thu.giaodich');
	const { title, idDotThu } = props;

	/**
	 * Điền giá trị cho form
	 * Vì Modal không destroyOnClose nên phải chú ý chỗ này
	 */
	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: GiaoDich.IRecord) => {
		const payload = { ...values, idDotThu, type: ETransactionType.DEPOSIT, isManual: true };
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						Loại giao dịch:{' '}
						<Tag color={colorTransactionType[ETransactionType.DEPOSIT]}>
							{transactionType[ETransactionType.DEPOSIT]}
						</Tag>
					</Col>
					<Col span={24}>
						<div className='text-error'>Chú ý: Giao dịch sau khi Thêm mới sẽ không thể chỉnh sửa!</div>
					</Col>

					<Col xs={24}>
						<Form.Item name='userSsoId' label='Sinh viên' rules={[...rules.required]}>
							<SelectSinhVienDebounce />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='amount' label='Số tiền giao dịch' rules={[...rules.required]}>
							<InputNumber
								style={{ width: '100%' }}
								min={1}
								max={1000000000}
								placeholder='Nhập số tiền'
								addonAfter='VND'
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='name'
							label='Nội dung giao dịch'
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder='Nhập nội dung' />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='paymentType' rules={[...rules.required]} label='Phương thức thanh toán'>
							<Select
								options={[ETransactionPaymentType.MANUAL, ETransactionPaymentType.BANK].map((item) => ({
									key: item,
									value: item,
									label: transactionPaymentLabel[item],
								}))}
								placeholder='Chọn phương thức thanh toán'
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='transactionDate' rules={[...rules.required]} label='Thời gian thanh toán'>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder='Chọn thời gian'
								disabledDate={(cur) => dayjs(cur).isAfter(dayjs())}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='ghiChu' rules={[...rules.text, ...rules.length(200)]} label='Ghi chú'>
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

export default FormGiaoDich;
