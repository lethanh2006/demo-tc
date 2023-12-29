import { Button, Modal, Tabs, Descriptions } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import GiaoDichPage from '../../GiaoDich';
import HoaDonThuPage from '../../HoaDon';
import TabTongQuanDotThu from './TabTongQuan';
import moment from 'moment';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
	const { visible, setVisible } = props;
	const { record: recordDotThu } = useModel('thu.dotthu');
	const [tabActive, setTabActive] = useState('1');

	return (
		<Modal title='Thống kê đợt thu' visible={visible} onCancel={() => setVisible(false)} footer={null} width={1000}>
			<Descriptions>
				<Descriptions.Item label='Tên đợt thu'>{recordDotThu?.tenDot}</Descriptions.Item>
				<Descriptions.Item label='Thời gian bắt đầu'>
					{recordDotThu?.thoiGianBatDau ? moment(recordDotThu.thoiGianBatDau).format('DD/MM/YYYY') : ''}
				</Descriptions.Item>
				<Descriptions.Item label='Thời gian kết thúc'>
					{recordDotThu?.thoiGianKetThuc ? moment(recordDotThu.thoiGianKetThuc).format('DD/MM/YYYY') : ''}
				</Descriptions.Item>
			</Descriptions>

			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				<Tabs.TabPane key='1' tab='Tổng quan' />
				<Tabs.TabPane key='2' tab='Phiếu thu' />
				<Tabs.TabPane key='3' tab='Lịch sử thanh toán' />
			</Tabs>

			{tabActive === '1' ? (
				<TabTongQuanDotThu />
			) : tabActive === '2' ? (
				<HoaDonThuPage idDotThu={recordDotThu?._id} />
			) : tabActive === '3' ? (
				<GiaoDichPage idDotThu={recordDotThu?._id} />
			) : null}

			<div style={{ textAlign: 'center', marginTop: 12 }}>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>
		</Modal>
	);
};

export default ModalThongKeDotThu;
