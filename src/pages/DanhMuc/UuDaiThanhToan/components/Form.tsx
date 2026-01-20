import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Switch } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormUuDaiThanhToan = (props: any) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('danhmuc.uudai');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { title, getData } = props;
	const tuDong = Form.useWatch('tuDong', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		if (edit) {
			putModel(record?._id ?? '', values, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			const prefix = recNamHoc?.ma.slice(-2);
			await postModel({ ...values, ma: `${prefix}_${values.ma}`, maNamHoc: recNamHoc?.ma }, getData)
				.then()
				.catch((er) => console.log(er));
		}
	};

	return (
		<Card
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'danhmuc.uudai.namhoc' })}>
							<Input value={recNamHoc?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.ma_uu_dai' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input
								placeholder={intl.formatMessage({ id: 'danhmuc.uudai.form.nhap_ma' })}
								disabled={edit}
								prefix={edit ? '' : `${recNamHoc?.ma.slice(-2)}_`}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='ten'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.ten_uu_dai' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'danhmuc.uudai.form.nhap_ten_uu_dai' })} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='maKhoanThuApDung'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.loai_khoan_thu_ap_dung' })}
							rules={[...rules.required]}
						>
							<SelectKhoanThu selectMa />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='phanTramUuDai'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.giatriuudai' })}
							rules={[...rules.required, ...rules.float(100, 0, 1)]}
						>
							<InputNumber
								style={{ width: '100%' }}
								min={0}
								max={100}
								addonAfter='%'
								placeholder={intl.formatMessage({ id: 'danhmuc.uudai.form.nhap_giatri_uu_dai' })}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='moTa'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.mo_ta' })}
							rules={[...rules.text, ...rules.length(500)]}
						>
							<Input.TextArea placeholder={intl.formatMessage({ id: 'danhmuc.uudai.form.nhap_mo_ta' })} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='active'
							label={intl.formatMessage({ id: 'danhmuc.uudai.form.trang_thai' })}
							valuePropName='checked'
							initialValue={false}
						>
							<Switch />
						</Form.Item>
					</Col>
					{/* <Col span={24} md={12}>
						<Form.Item name='tuDong' label='Tự động thêm ưu đãi khi sinh viên nộp tiền' valuePropName='checked'>
							<Switch />
						</Form.Item>
					</Col> */}
					{/* {!!tuDong ? (
						<Col span={24} md={12}>
							<Form.Item
								name='mucPhiApDung'
								label='Ngưỡng hưởng ưu đãi'
								rules={[...rules.required]}
								tooltip='Nếu sinh viên nộp trước mức phí này thì sẽ được hưởng ưu đãi'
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
					) : null} */}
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

export default FormUuDaiThanhToan;
