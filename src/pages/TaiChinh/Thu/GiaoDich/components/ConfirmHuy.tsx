import { ETransactionPaymentType } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Empty, Form, Input, Modal } from 'antd';
import { useIntl, useModel } from 'umi';

const ConfirmHuyGiaoDich = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { huyGiaoDichModel, record, formSubmiting } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;
	const intl = useIntl();

	const onFinish = (values: any) => {
		if (record?._id) {
			huyGiaoDichModel(record._id, values).then(() => {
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
			title={intl.formatMessage({ id: 'thongtinthu.giaodich.huytitle' })}
		>
			{record?.paymentType !== ETransactionPaymentType.MANUAL ? (
				<Empty description={intl.formatMessage({ id: 'thongtinthu.giaodich.huydescriptionempty' })} />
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
						<div style={{ color: 'orange', fontSize: 48 }}>
							<ExclamationCircleFilled />
						</div>
						<div style={{ textAlign: 'center' }}>
							{intl.formatMessage(
								{ id: 'thongtinthu.giaodich.huyconfirm' },
								{
									date: <b>{dayjs(record.transactionDate || record.createdAt).format('HH:mm DD/MM/YYYY')}</b>,
									amount: <b>{inputFormat(record.amount)}</b>,
									user: <b>{record.manualUserFullname}</b>,
								},
							)}
						</div>
						<div>
							<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.giaodich.huywarning' })}</i>
						</div>
					</div>

					<Form.Item
						label={intl.formatMessage({ id: 'thongtinthu.giaodich.form.ghichu' })}
						name='ghiChu'
						rules={[...rules.text, ...rules.length(200)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.giaodich.huyghichuplaceholder' })} />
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

export default ConfirmHuyGiaoDich;
