import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormKHHD = (props: { afterAddNew: (rec: KeHoachNam.IChiKeHoachHoatDong) => void }) => {
	const intl = useIntl();
	const { afterAddNew } = props;
	const [form] = Form.useForm();
	const { postModel, putModel, setRecord, record, edit, setEdit, setVisibleForm, formSubmiting, visibleForm } =
		useModel('kehoachnam.chikehoachhoatdong');

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: KeHoachNam.IChiKeHoachHoatDong) => {
		if (edit) {
			putModel(record?._id ?? '', values, undefined, undefined, false)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(values, undefined, false)
				.then((rec) => {
					setRecord(rec);
					setEdit(true);
					if (afterAddNew) afterAddNew(rec);
				})
				.catch((er) => console.log(er));
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				<Col xs={24}>
					<Form.Item
						name='tenKeHoach'
						label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdong' })}
						rules={[...rules.required, ...rules.text, ...rules.length(250)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhaptenhoatdong' })} />
					</Form.Item>
				</Col>
			</Row>
			<div className='form-footer'>
				<Button loading={formSubmiting} htmlType='submit' type='primary'>
					{!edit
						? intl.formatMessage({ id: 'global.button.themmoi' }) + ' '
						: intl.formatMessage({ id: 'global.button.luulai' })}
				</Button>
				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Form>
	);
};

export default FormKHHD;
