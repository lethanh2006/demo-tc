import ModalExpandable from '@/components/Table/ModalExpandable';
import useCheckAccess from '@/hooks/useCheckAccess';
import UuDaiUserDotThuPage from '@/pages/DanhMuc/UuDaiThanhToan/UserDot';
import dayjs from '@/utils/dayjs';
import { Button, Descriptions, Empty, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import GiaoDichPage from '../../GiaoDich';
import HoaDonThuPage from '../../HoaDon';
import TabTongQuanDotThu from './TabTongQuan';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
	const intl = useIntl();
	const { visible, setVisible } = props;
	const { record: recordDotThu, setRecord: setDotThu } = useModel('thu.dotthu');
	// TODO: update mã phân quyền
	const allowTongQuan = useCheckAccess('tai-chinh|trang-chu');
	const [tabActive, setTabActive] = useState(allowTongQuan ? '1' : '2');

	useEffect(() => {
		if (!visible) setDotThu(undefined);
	}, [visible]);

	return (
		<ModalExpandable
			title={intl.formatMessage({ id: 'thongtinthu.dotthu.thongketitle' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={1200}
		>
			{!recordDotThu?._id ? (
				<Empty />
			) : (
				<>
					<Descriptions>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.dotthu.ten' })} span={3}>
							{recordDotThu?.tenDot}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.dotthu.thoigianthu' })}>
							{recordDotThu?.thoiGianBatDau && recordDotThu.thoiGianKetThuc ? (
								`${dayjs(recordDotThu.thoiGianBatDau).format('HH:mm DD/MM')} - ${dayjs(
									recordDotThu.thoiGianKetThuc,
								).format('HH:mm DD/MM/YYYY')}`
							) : (
								<i className='text-error'>{intl.formatMessage({ id: 'thongtinthu.dotthu.chuacothoigian' })}</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.dotthu.hinhthucthanhtoan' })} span={2}>
							{[recordDotThu?.kenhThanhToan?.maNganHang, recordDotThu.kenhThanhToan?.tenNganHang]
								.filter(Boolean)
								.join(' - ')}
						</Descriptions.Item>
					</Descriptions>

					<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
						{allowTongQuan ? (
							<Tabs.TabPane key='1' tab={intl.formatMessage({ id: 'thongtinthu.dotthu.tabtongquan' })} />
						) : null}
						<Tabs.TabPane key='2' tab={intl.formatMessage({ id: 'thongtinthu.dotthu.tabphieuthu' })} />
						<Tabs.TabPane key='4' tab={intl.formatMessage({ id: 'thongtinthu.dotthu.tabsvuudai' })} />
						<Tabs.TabPane key='3' tab={intl.formatMessage({ id: 'thongtinthu.dotthu.tablichsugiaodich' })} />
					</Tabs>

					{tabActive === '1' ? (
						<TabTongQuanDotThu />
					) : tabActive === '2' ? (
						<HoaDonThuPage idDotThu={recordDotThu?._id} />
					) : tabActive === '3' ? (
						<GiaoDichPage idDotThu={recordDotThu?._id} hideCard />
					) : tabActive === '4' ? (
						<UuDaiUserDotThuPage />
					) : null}
				</>
			)}

			<div style={{ textAlign: 'center', marginTop: 12 }}>
				<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
			</div>
		</ModalExpandable>
	);
};

export default ModalThongKeDotThu;
