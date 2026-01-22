import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row, Select, Spin } from 'antd';
import { useIntl, useModel } from 'umi';

import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import dayjs from '@/utils/dayjs';
import { useEffect } from 'react';
import TableThanhVien from './TableThanhVien';

const FormHoiDong = () => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, edit, postModel, putModel, setVisibleForm, loading } = useModel('quytrinh.hoidong');
	const { record: recordDot } = useModel('quytrinh.dotquytrinh');
	const { record: recordQuyTrinh } = useModel('quytrinh.quanlyquytrinh');
	const onFinish = async (values: any) => {
		try {
			const payload = {
				...record,
				...values,
				startDate: values?.thoiGian?.[0],
				endDate: values?.thoiGian?.[1],
				thoiGian: undefined,
				quyTrinhId: recordQuyTrinh?._id,
				dotQuyTrinhId: recordDot?._id,
			};
			if (edit) {
				putModel(record?._id ?? '', payload);
			} else {
				postModel(payload);
			}
		} catch (e) {
			console.log(e);
		}
	};
	useEffect(() => {
		if (record && edit) {
			form.setFieldsValue({ ...record, thoiGian: [dayjs(record?.startDate), dayjs(record?.endDate)] });
		}
	}, [record, edit]);
	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Spin spinning={loading}>
				<Form onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.tenhoidong' })}
								name={'ten'}
								rules={[...rules.required, ...rules.length(500)]}
							>
								<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhaptenhoidong' })} autoFocus />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.thoigiandienra' })}
								name={'thoiGian'}
								rules={[...rules.required]}
							>
								<MyDateRangePicker showTime format={'HH:mm DD/MM/YYYY'} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.buocxuly' })}
								name={'maBuoc'}
								rules={[...rules.required]}
							>
								<Select
									placeholder={intl.formatMessage({ id: 'quytrinhdong.chonbuocxuly' })}
									options={recordQuyTrinh?.danhSachBuocXuLy?.map((item) => ({ value: item.ma, label: item.ten }))}
								/>
							</Form.Item>
						</Col>
						<Col span={24}>
							<div className='ant-descriptions-title' style={{ marginBottom: 12 }}>
								{intl.formatMessage({ id: 'quytrinhdong.danhsachthanhvien' })}
							</div>
							<TableThanhVien mode='edit' />
						</Col>

						<Col span={24}>
							<Form.Item>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
										{edit
											? intl.formatMessage({ id: 'global.button.luulai' })
											: intl.formatMessage({ id: 'global.button.themmoi' })}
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
			</Spin>
		</Card>
	);
};
export default FormHoiDong;
