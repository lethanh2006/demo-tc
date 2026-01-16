import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Checkbox, Form, Modal } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';

const ConfirmKetThucDotThu = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData?: () => void;
}) => {
	const intl = useIntl();
	const { record, ketThucDotThuModel, formSubmiting } = useModel('thu.dotthu');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;
	const [dongY, setVisibleDongY] = useState<boolean>(false);

	const handleKetThuc = () => {
		if (record?._id) {
			ketThucDotThuModel(record._id, getData).then(() => {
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
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_ketthuc.title' })}
		>
			<Form form={form} layout='vertical'>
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
						<b>{intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_ketthuc.content' })}</b>
						<br />
						<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_ketthuc.note' })}</i>
					</div>
				</div>

				<Checkbox onChange={(val) => setVisibleDongY(val?.target?.checked)}>
					{intl.formatMessage({ id: 'thongtinthu.phieuthu.confirm_ketthuc.content' })}
				</Checkbox>

				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' loading={formSubmiting} disabled={!dongY} onClick={() => handleKetThuc()}>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmKetThucDotThu;
