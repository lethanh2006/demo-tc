import { QuyMacDinh } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { AutoComplete, Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormQuy = () => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, getModel, formSubmiting } = useModel('quytaichinh');
	const intl = useIntl();

	useEffect(() => {
		if (record?._id) form.setFieldsValue(record);
		else {
			form.resetFields();
			form.setFieldsValue({ namTaiChinh: dayjs().year() });
		}
	}, [record?._id]);

	const onFinish = async (values: QuyTaiChinh.Record) => {
		const payload = {
			...record,
			...values,
		};

		if (edit) {
			putModel(record?._id ?? '', payload, getModel)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, getModel)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'quy.title.add' })}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='maKhoanTrichLapQuy'
							label={intl.formatMessage({ id: 'quy.ma' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<AutoComplete
								options={Object.entries(QuyMacDinh).map(([value, title]) => ({
									value,
									label: value + ' - ' + title,
									title,
								}))}
								onSelect={(val, option) => form.setFieldsValue({ tenKhoanTrichQuy: option.title })}
								placeholder={intl.formatMessage({ id: 'quy.ma' })}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='tenKhoanTrichQuy'
							label={intl.formatMessage({ id: 'quy.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'quy.ten' })} />
						</Form.Item>
					</Col>

					<Col xs={12}>
						<Form.Item name='namTaiChinh' label={intl.formatMessage({ id: 'quy.nam' })} rules={[...rules.required]}>
							<Select
								placeholder={intl.formatMessage({ id: 'quy.chonNam' })}
								options={_.range(2023, 2033).map((item) => ({
									key: item,
									value: item,
									label: item,
								}))}
								optionFilterProp='label'
							/>
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='soTienQuy' label={intl.formatMessage({ id: 'quy.soTien' })} rules={[...rules.required]}>
							<InputNumber
								placeholder={intl.formatMessage({ id: 'quy.soTien' })}
								min={0}
								// addonAfter={selectAfter}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'quy.button.themmoiquy' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormQuy;
