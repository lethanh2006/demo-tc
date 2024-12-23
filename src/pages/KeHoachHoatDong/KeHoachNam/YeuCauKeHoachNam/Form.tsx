import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormYeuCauKeHoachNam = (props: {
	onOk: (val: any) => void;
	recYeuCau: any;
	setRecYeuCau: any;
	getData: () => void;
}) => {
	const [form] = Form.useForm();
	const { onOk, recYeuCau, setRecYeuCau, getData } = props;
	const { formSubmiting, record: recKeHoachNam } = useModel('kehoachnam.kehoachnam');
	const { visibleForm, setVisibleForm, putModel, postModel, record, edit } = useModel('kehoachnam.yeucaukehoachnam');
	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
			setRecYeuCau(undefined);
		} else if (recYeuCau?.index) form.setFieldsValue(recYeuCau);
	}, [visibleForm, recYeuCau?.index]);

	const onFinish = async (values: any) => {
		if (!recKeHoachNam?._id) {
			onOk(values);
		} else {
			if (edit) {
				putModel(record?._id ?? '', { ...values, idKeHoachNam: recKeHoachNam?._id }, getData).catch((err) =>
					console.log(err),
				);
			} else {
				postModel({ ...values, idKeHoachNam: recKeHoachNam?._id }, getData).catch((err) => console.log(err));
			}
		}
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				<Col xs={24}>
					<Form.Item name='noiDung' label='Nội dung' rules={[...rules.required]}>
						<Input.TextArea rows={3} placeholder='Nhập nội dung' />
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='ketQuaCanDat' label='Kết quả cần đạt' rules={[...rules.text]}>
						<Input.TextArea rows={3} placeholder='Nhập nội dung' />
					</Form.Item>
				</Col>
			</Row>

			<div className='form-footer'>
				<Button loading={formSubmiting} htmlType='submit' type='primary'>
					{!recYeuCau?.index ? 'Thêm mới' : 'Lưu lại'}
				</Button>
				<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
			</div>
		</Form>
	);
};

export default FormYeuCauKeHoachNam;
