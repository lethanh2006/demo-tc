import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalImportDuToanKinhPhi = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	onChange?: (data: any[]) => void;
	value: any[];
}) => {
	const intl = useIntl();
	const { visible, setVisible, onChange, value } = props;
	const [form] = Form.useForm();
	const { importToChucDuToanModel, formSubmiting } = useModel('kehoachnam.dutoankinhphi');

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = async (values: any) => {
		values.file = values?.file?.fileList?.[0].originFileObj;

		importToChucDuToanModel(values)
			.then((res: any) => {
				const resnew =
					res?.map((item: any, index: number) => {
						return { ...item, soThuTu: index + 1 + (value?.length ?? 0) };
					}) || [];
				if (onChange) onChange([...(value ?? []), ...resnew]);
				setVisible(false);
			})
			.catch((err: any) => console.log(err));
	};

	return (
		<Modal
			title={intl.formatMessage({ id: 'global.button.nhapdulieu' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			destroyOnClose
		>
			<Form layout='vertical' onFinish={onFinish} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<Form.Item
							name='file'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.taptindulieu' })}
							rules={[...rules.fileRequired]}
						>
							<UploadFile
								accept='.xls, .xlsx'
								drag
								buttonDescription={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chontaptindulieu' })}
							/>
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>

					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalImportDuToanKinhPhi;
