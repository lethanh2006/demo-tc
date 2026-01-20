import { Button, Col, Modal, Row } from 'antd';
import { useIntl, useModel } from 'umi';

const ModalThongKeDotChi = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
	const intl = useIntl();
	const { record } = useModel('chi.dotchi');
	const { visible, setVisible } = props;

	return (
		<Modal
			title={intl.formatMessage({ id: 'thongtinchi.dotchi.thongkedotchi' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
		>
			<Row gutter={[12, 12]}>
				<Col span={24}>
					<b>{intl.formatMessage({ id: 'thongtinchi.dotchi.tongphaichi' })}:</b>
				</Col>
				<Col span={24}>
					<b>{intl.formatMessage({ id: 'thongtinchi.dotchi.tongdachi' })}:</b>
				</Col>
				<Col span={24}>
					<b>{intl.formatMessage({ id: 'thongtinchi.dotchi.sotiendachi' })}:</b>
				</Col>
				<Col span={24}>
					<div style={{ textAlign: 'center' }}>
						<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
					</div>
				</Col>
			</Row>
		</Modal>
	);
};

export default ModalThongKeDotChi;
