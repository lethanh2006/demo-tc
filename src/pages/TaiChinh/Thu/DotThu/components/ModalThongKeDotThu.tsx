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
	// const { setFilterParams, filterParams } = useModel('thongketaichinh');
	// const { dataThongKeTheoHinhThucThanhToan } = useModel('thu.chitietthu');
	// const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
	const [tabActive, setTabActive] = useState('1');

	// useEffect(() => {
	// 	if (visible && recordDotThu?._id) {
	// 		const param: ThongKeTaiChinh.TFilterBaoCao = {
	// 			dot: recordDotThu._id,
	// 			kieuHienThi: EKieuHienThi.NAM,
	// 		};
	// 		getTongHopThu(param).then((response) => {
	// 			setDataTongHop(response.data?.data);
	// 		});
	// 		setFilterParams(param);
	// 	}
	// }, [recordDotThu?._id, visible]);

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
