import UuDaiUserPage from '@/pages/DanhMuc/UuDaiThanhToan/UuDaiUser';
import { Button, Descriptions, Modal, Tabs } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import GiaoDichPage from '../../GiaoDich';
import HoaDonThuPage from '../../HoaDon';
import TabTongQuanDotThu from './TabTongQuan';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
	const { visible, setVisible } = props;
	const { record: recordDotThu } = useModel('thu.dotthu');
	const [tabActive, setTabActive] = useState('1');

	return (
		<Modal title='Thống kê đợt thu' visible={visible} onCancel={() => setVisible(false)} footer={null} width={1000}>
			<Descriptions column={{ xs: 1, sm: 1, md: 4, xl: 4, xxl: 4 }}>
				<Descriptions.Item label='Tên đợt' span={2}>
					{recordDotThu?.tenDot}
				</Descriptions.Item>
				<Descriptions.Item label='Bắt đầu'>
					{recordDotThu?.thoiGianBatDau ? moment(recordDotThu.thoiGianBatDau).format('HH:mm DD/MM/YYYY') : ''}
				</Descriptions.Item>
				<Descriptions.Item label='Kết thúc'>
					{recordDotThu?.thoiGianKetThuc ? moment(recordDotThu.thoiGianKetThuc).format('HH:mm DD/MM/YYYY') : ''}
				</Descriptions.Item>
			</Descriptions>

			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				<Tabs.TabPane key='1' tab='Tổng quan' />
				<Tabs.TabPane key='2' tab='Phiếu thu' />
				<Tabs.TabPane key='4' tab='SV hưởng ưu đãi' />
				<Tabs.TabPane key='3' tab='Lịch sử giao dịch' />
			</Tabs>

			{tabActive === '1' ? (
				<TabTongQuanDotThu />
			) : tabActive === '2' ? (
				<HoaDonThuPage idDotThu={recordDotThu?._id} />
			) : tabActive === '3' ? (
				<GiaoDichPage idDotThu={recordDotThu?._id} />
			) : tabActive === '4' ? (
				<UuDaiUserPage idDotThu={recordDotThu?._id} />
			) : null}

			<div style={{ textAlign: 'center', marginTop: 12 }}>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>
		</Modal>
	);
};

export default ModalThongKeDotThu;
