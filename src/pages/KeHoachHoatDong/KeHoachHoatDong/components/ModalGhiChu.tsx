import rules from '@/utils/rules';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalGhiChu = (props: { onOk: () => void; visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const { onOk, visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record, formSubmiting, ghiChuTaiChinhModel } = useModel('kehoachnam.kehoachhoatdong');

	useEffect(() => {
		if (!visibleForm) form.resetFields();
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await ghiChuTaiChinhModel(record?._id ?? '', {
			...value,
		})
			.then(() => {
				setVisibleForm(false);
				if (onOk) onOk();
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Ghi chú dự trù kinh phí'
			footer={null}
			maskClosable={false}
			width={600}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<Form.Item name='noiDungGopY' label='Nội dung' rules={[...rules.required]}>
							<Input.TextArea rows={3} placeholder='Nhập nội dung' />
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
