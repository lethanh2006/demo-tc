import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGhiChu = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const { visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { record, formSubmiting, putGhiChuDuToanKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { getModel } = useModel('kehoachnam.ykiendutoankinhphi');

	const getData = () =>
		recKHHĐ?._id &&
		getModel(undefined, undefined, undefined, undefined, undefined, `ke-hoach-hoat-dong/${recKHHĐ?._id}`);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await putGhiChuDuToanKinhPhiModel(record?._id ?? '', value, getData)
			.then(() => {
				setVisibleForm(false);
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Ghi chú nội bộ dự toán kinh phí'
			footer={null}
			maskClosable={false}
			width={600}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<Form.Item name='noiDung' label='Ý kiến' rules={[...rules.required]}>
							<Input.TextArea rows={3} placeholder='Nhập ý kiến' />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						Xác nhận
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalGhiChu;
