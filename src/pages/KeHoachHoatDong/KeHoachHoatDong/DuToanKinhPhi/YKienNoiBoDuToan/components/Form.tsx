import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectDuToanKinhPhi from '../../components/Select';

const FormYKienNoiBoDuToan = (props: any) => {
	const intl = useIntl();
	const { title, getData } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { formSubmiting: formSubmitingDuToan, putGhiChuDuToanKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { formSubmiting, setVisibleForm, visibleForm, record, edit, putModel } = useModel(
		'kehoachnam.ykiendutoankinhphi',
	);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?._id) form.setFieldsValue(record);
	}, [visibleForm, record?._id]);

	const onFinish = async (values: KeHoachNam.IYKienDuToanKinhPhi) => {
		if (edit) {
			putModel(record?._id ?? '', values, getData)
				.then()
				.catch((err) => console.log(err));
		} else {
			putGhiChuDuToanKinhPhiModel(values?.duToanKinhPhiId ?? '', { noiDung: values.noiDung }, getData)
				.then(() => {
					setVisibleForm(false);
				})
				.catch((er) => console.log(er));
		}
	};

	return (
		<Card
			title={`${edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'global.button.themmoi' })} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='duToanKinhPhiId'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dutoankinhphi' })}
							rules={[...rules.required]}
						>
							<SelectDuToanKinhPhi idKHHĐ={recKHHĐ?._id ?? ''} isSetRecord disabled={edit} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='noiDung'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykien' })}
							rules={[...rules.required]}
						>
							<Input.TextArea
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapykien' })}
							/>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting || formSubmitingDuToan} htmlType='submit' type='primary'>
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

export default FormYKienNoiBoDuToan;
