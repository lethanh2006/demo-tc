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
import { useIntl, useModel } from 'umi';

const FormGiaoDich = (props: { title?: string; idDotThu?: string; [key: string]: any }) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('thu.giaodich');
	const { title, idDotThu } = props;
	const intl = useIntl();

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
		<Card
			title={intl.formatMessage(
				{ id: !edit ? 'thongtinthu.giaodich.form.addtitle' : 'thongtinthu.giaodich.form.edittitle' },
				{ title: title?.toLowerCase() },
			)}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						{intl.formatMessage({ id: 'thongtinthu.giaodich.form.loaigiaodich' })}:{' '}
						<Tag color={colorTransactionType[ETransactionType.DEPOSIT]}>
							{transactionType[ETransactionType.DEPOSIT]}
						</Tag>
					</Col>
					<Col span={24}>
						<div className='text-error'>{intl.formatMessage({ id: 'thongtinthu.giaodich.form.warning' })}</div>
					</Col>

					<Col xs={24}>
						<Form.Item
							name='userSsoId'
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.sinhvien' })}
							rules={[...rules.required]}
						>
							<SelectSinhVienDebounce />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='amount'
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.sotiengiaodichlabel' })}
							rules={[...rules.required]}
						>
							<InputNumber
								style={{ width: '100%' }}
								min={1}
								max={1000000000}
								placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.nhapsotien' })}
								addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='name'
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.noidunggiaodich' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.nhapnoidung' })} />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='paymentType'
							rules={[...rules.required]}
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.phuongthucthanhtoan' })}
						>
							<Select
								options={[ETransactionPaymentType.MANUAL, ETransactionPaymentType.BANK].map((item) => ({
									key: item,
									value: item,
									label: transactionPaymentLabel[item],
								}))}
								placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.chonphuongthuc' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='transactionDate'
							rules={[...rules.required]}
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.thoigianthanhtoan' })}
						>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.chonthoigian' })}
								disabledDate={(cur) => dayjs(cur).isAfter(dayjs())}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='ghiChu'
							rules={[...rules.text, ...rules.length(200)]}
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.ghichu' })}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.form.nhapghichu' })} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormGiaoDich;
