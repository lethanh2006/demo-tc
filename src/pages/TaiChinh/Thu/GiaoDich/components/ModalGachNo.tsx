import dayjs from '@/utils/dayjs';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Form, Modal } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import FormGachNoThuCong from './FormGachNo';

const ModalGachNo = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { chuyenVienGachNoModel, formSubmiting, record } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;
	const intl = useIntl();

	useEffect(() => {
		if (!visible) resetFieldsForm(form, { transactionDate: dayjs() });
	}, [visible]);

	const onFinish = (values: any) => {
		const data = {
			...values,
			identityCode: record?.identityCode,
			amount: record?.amount,
			// bankName: 'bidv',
			// transactionDate: record?.transactionDate,
		};
		chuyenVienGachNoModel(data, getData).then(() => {
			setVisible(false);
		});
	};

	return (
		<Modal
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={600}
			title={intl.formatMessage({ id: 'thongtinthu.giaodich.modalgachno.title' })}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
						alignItems: 'center',
						marginBottom: 12,
					}}
				>
					<div style={{ fontSize: 48 }} className='text-success'>
						<CheckCircleOutlined />
					</div>
					<div style={{ textAlign: 'center', fontSize: 16 }}>
						{intl.formatMessage(
							{ id: 'thongtinthu.giaodich.modalgachno.confirm' },
							{ code: <b>{record?.identityCode ?? ''}</b>, amount: <b>{inputFormat(record?.amount ?? 0)}</b> },
						)}
					</div>
				</div>
				<div style={{ marginBottom: 12 }}>
					{intl.formatMessage({ id: 'thongtinthu.giaodich.modalgachno.note' })}
					<br />
				</div>

				<FormGachNoThuCong />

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

export default ModalGachNo;
