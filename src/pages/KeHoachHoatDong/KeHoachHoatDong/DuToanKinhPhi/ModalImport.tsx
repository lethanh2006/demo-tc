import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalImportDuToanKinhPhi = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData: () => void;
}) => {
	const { visible, setVisible, getData } = props;
	const [form] = Form.useForm();
	const { record } = useModel('kehoachnam.kehoachhoatdong');
	const { importToChucDuToanModel, formSubmiting, postModel } = useModel('kehoachnam.dutoankinhphi');

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = async (values: any) => {
		values.file = values?.file?.fileList?.[0].originFileObj;

		importToChucDuToanModel(values)
			.then((res: any) => {
				setVisible(false);
				// for (let i = 0; i < res?.length; i++) {
				// 	postModel({
				// 		keHoachHoatDongNamId: record?._id,
				// 		...res[i],
				// 	});
				// }
				// if (getData) getData();
			})
			.catch((err: any) => console.log(err));
	};

	return (
		<Modal
			title='Nhập dữ liệu'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			destroyOnClose
		>
			<Form layout='vertical' onFinish={onFinish} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<Form.Item name='file' label='Tập tin dữ liệu' rules={[...rules.fileRequired]}>
							<UploadFile accept='.xls, .xlsx' drag buttonDescription='Chọn tập tin dữ liệu để nhập vào hệ thống' />
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						Lưu lại
					</Button>

					<Button onClick={() => setVisible(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalImportDuToanKinhPhi;
