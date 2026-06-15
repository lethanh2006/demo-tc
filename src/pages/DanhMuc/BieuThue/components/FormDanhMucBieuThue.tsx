import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row } from 'antd';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import TableBacThue from './FormItemBacThue';

const FormDanhMucBieuThue = () => {
	const intl = useIntl();
	const { edit, formSubmiting, setVisibleForm, record, visibleForm, postModel, putModel, getAllModel, isView } =
		useModel('danhmuc.quanlybacthue');
	const [form] = Form.useForm();
	const currentYear = dayjs().year();
	useEffect(() => {
		if (!edit) {
			resetFieldsForm(form);
			form.setFieldsValue({
				nam: currentYear,
			});
		} else if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) {
			form.setFieldsValue({
				nam: record.nam,
				dinhMucGiamTruCaNhan: record.dinhMucGiamTruCaNhan,
				dinhMucGiamTruNguoiPhuThuoc: record.dinhMucGiamTruNguoiPhuThuoc,
			});
		}
	}, [record?._id, visibleForm]);

	const onFinish = (values: any) => {
		const payload = {
			nam: Number(values.nam),
			dinhMucGiamTruCaNhan: Number(values.dinhMucGiamTruCaNhan),
			dinhMucGiamTruNguoiPhuThuoc: Number(values.dinhMucGiamTruNguoiPhuThuoc),
			bacThue: record?.bacThue || [],
		};

		if (edit) {
			putModel(record?._id ?? '', payload);
		} else {
			postModel(payload);
		}

		getAllModel();
		setVisibleForm(false);
	};

	return (
		<>
			<Card
				title={
					edit
						? intl.formatMessage({ id: 'global.button.chinhsua' })
						: intl.formatMessage({ id: 'global.button.themmoi' })
				}
			>
				<Form onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item
								name={'nam'}
								label={intl.formatMessage({ id: 'bieuthue.field.nam' })}
								rules={[...rules.required]}
							>
								<InputNumber
									placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.nam' })}
									disabled={isView}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name={'dinhMucGiamTruCaNhan'}
								label={intl.formatMessage({ id: 'bieuthue.field.giamtru.banthan' })}
								rules={[...rules.required]}
							>
								<InputNumber
									placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.khoangiamtrubanthan' })}
									disabled={isView}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name={'dinhMucGiamTruNguoiPhuThuoc'}
								label={intl.formatMessage({ id: 'bieuthue.field.giamtru.phuthuoc' })}
								rules={[...rules.required]}
							>
								<InputNumber
									placeholder={intl.formatMessage({ id: 'bieuthue.placeholder.khoangiamtruphuthuoc' })}
									disabled={isView}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
						<Col span={24}>
							<TableBacThue />
						</Col>
					</Row>

					<div className='form-footer'>
						{!isView && (
							<>
								<Button loading={formSubmiting} htmlType='submit' type='primary'>
									{!edit
										? intl.formatMessage({ id: 'global.button.themmoi' })
										: intl.formatMessage({ id: 'global.button.luulai' })}
								</Button>
							</>
						)}

						<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
					</div>
				</Form>
			</Card>
		</>
	);
};
export default FormDanhMucBieuThue;
