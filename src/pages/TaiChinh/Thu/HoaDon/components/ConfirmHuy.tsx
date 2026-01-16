import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ConfirmHuyHoaDon = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const intl = useIntl();
	const { dongHoaDonModel, record, formSubmiting } = useModel('thu.hoadon');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [record?._id, visible]);

	const onFinish = (values: any) => {
		if (record?._id) {
			dongHoaDonModel(record._id, values).then(() => {
				if (getData) getData();
				setVisible(false);
			});
		}
	};

	return (
		<Modal
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.dong_phieu_thu' })}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
						alignItems: 'center',
						marginBottom: 24,
					}}
				>
					<div style={{ color: 'orange', fontSize: 48 }}>
						<ExclamationCircleFilled />
					</div>
					<div style={{ textAlign: 'center' }}>
						<b>{intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_huy.content_full' })}</b>
						<br />
						<span
							dangerouslySetInnerHTML={{
								__html: intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_huy.note_refund' }),
							}}
						/>
					</div>
				</div>

				<Form.Item
					label={intl.formatMessage({ id: 'thongtinthu.phieuthu.form.ghi_chu' })}
					name='ghiChu'
					rules={[...rules.text, ...rules.length(200)]}
				>
					<Input placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.note_placeholder' })} />
				</Form.Item>
				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmHuyHoaDon;
