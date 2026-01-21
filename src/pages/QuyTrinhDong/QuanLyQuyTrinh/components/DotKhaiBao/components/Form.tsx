import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row } from 'antd';
import { RangePickerProps } from 'antd/lib/date-picker';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormDotQuyTrinh = () => {
	const intl = useIntl();
	const { postModel, getModel, edit, record, putModel, setVisibleForm } = useModel('quytrinh.dotquytrinh');
	const { record: recordQuyTrinh } = useModel('quytrinh.quanlyquytrinh');
	const [form] = Form.useForm();
	const [startDate, setStartDate] = useState<any>();
	const [endDate, setEndDate] = useState<any>();
	const onFinish = async (values: any) => {
		try {
			const payload = {
				...values,
				thoiGianBatDau: dayjs(values?.thoiGianBatDau).toISOString(),
				thoiGianKetThuc: dayjs(values?.thoiGianKetThuc).toISOString(),
				quyTrinhId: recordQuyTrinh?._id,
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
		return current && endDate && dayjs(current).isAfter(endDate);
	};
	const disabledEndDate: RangePickerProps['disabledDate'] = (current) => {
		// Can not select days before today and today
		return current && startDate && dayjs(current).isBefore(startDate);
	};
	useEffect(() => {
		if (record && edit) {
			form.setFieldsValue({
				...record,
				thoiGianBatDau: dayjs(record?.thoiGianBatDau),
				thoiGianKetThuc: dayjs(record?.thoiGianKetThuc),
			});
		}
	}, [record, edit]);
	return (
		<Card title={intl.formatMessage({ id: edit ? 'global.button.chinhsua' : 'global.button.themmoi' })}>
			<Form onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={16}>
					<Col span={24}>
						<Form.Item
							name={'ten'}
							label={intl.formatMessage({ id: 'quytrinhdong.tendot' })}
							rules={[...rules.required, ...rules.length(200)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhaptendot' })} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							name={'thoiGianBatDau'}
							label={intl.formatMessage({ id: 'quytrinhdong.thoigianbatdau' })}
							rules={[...rules.required]}
						>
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
						<Form.Item
							name={'thoiGianKetThuc'}
							label={intl.formatMessage({ id: 'quytrinhdong.thoigianketthuc' })}
							rules={[...rules.required]}
						>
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
						<Form.Item>
							<div style={{ display: 'flex', justifyContent: 'center' }}>
								<Button type={'primary'} htmlType={'submit'} style={{ marginRight: 8 }}>
									{intl.formatMessage({ id: edit ? 'global.button.luulai' : 'global.button.themmoi' })}
								</Button>
								<Button
									onClick={() => {
										setVisibleForm(false);
									}}
								>
									{intl.formatMessage({ id: 'global.button.dong' })}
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
