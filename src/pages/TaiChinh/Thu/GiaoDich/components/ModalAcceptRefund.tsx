import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Empty, Form, Input, Modal } from 'antd';
import { useIntl, useModel } from 'umi';

const ModalAcceptRefund = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { xacNhanHoanTienModel, selectedIds, formSubmiting } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;
	const intl = useIntl();

	const onFinish = (values: any) => {
		if (selectedIds?.length) {
			xacNhanHoanTienModel({ identityCodeList: selectedIds, ...values }).then(() => {
				resetFieldsForm(form);
				setVisible(false);
				if (getData) getData();
			});
		}
	};

	return (
		<Modal
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			title={intl.formatMessage({ id: 'thongtinthu.giaodich.hoantien.title' })}
		>
			{!selectedIds?.length ? (
				<Empty description={intl.formatMessage({ id: 'thongtinthu.giaodich.hoantien.empty' })} />
			) : (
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
						<div style={{ fontSize: 48 }} className='text-success'>
							<CheckCircleOutlined />
						</div>
						<div style={{ textAlign: 'center' }}>
							{intl.formatMessage(
								{ id: 'thongtinthu.giaodich.hoantien.confirm' },
								{ count: <b>{selectedIds.length}</b> },
							)}
						</div>
						<div>
							<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.giaodich.hoantien.warning' })}</i>
						</div>
					</div>

					<Form.Item
						label={intl.formatMessage({ id: 'thongtinthu.giaodich.hoantien.ghichu' })}
						name='ghiChu'
						rules={[...rules.text, ...rules.length(200)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.hoantien.nhapghichu' })} />
					</Form.Item>
					<div className='form-footer' style={{ marginTop: 18 }}>
						<Button type='primary' htmlType='submit' loading={formSubmiting}>
							{intl.formatMessage({ id: 'global.button.xacnhan' })}
						</Button>
						<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
					</div>
				</Form>
			)}
		</Modal>
	);
};

export default ModalAcceptRefund;
