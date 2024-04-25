import useCheckAccess from '@/hooks/useCheckAccess';
import { unitName } from '@/services/base/constant';
import { Card, Col, Row } from 'antd';
import CardThongKeChi from './components/CardThongKeChi';
import CharThongKeKHHĐ from './components/CharThongKeKHHĐ';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';

const TrangChuPage = () => {
	const accessTrangChu = useCheckAccess('tai-chinh|trang-chu');
	if (accessTrangChu)
		return (
			<>
				<Row gutter={[16, 16]}>
					<Col span={24}>
						<ChartLoaiKhoanThu />
					</Col>
					<Col span={24}>
						<ChartHinhThuc />
					</Col>
					<Col span={24}>
						<CharThongKeKHHĐ />
					</Col>
					<Col span={24}>
						<CardThongKeChi />
					</Col>
				</Row>
			</>
		);
	else
		return (
			<>
				<Card bodyStyle={{ height: '100%' }}>
					<div className='home-welcome'>
						<h1 className='title'>PHÂN HỆ TÀI CHÍNH</h1>
						<h2 className='sub-title'>HỆ THỐNG CHUYỂN ĐỔI SỐ - {unitName.toUpperCase()}</h2>
					</div>
				</Card>
			</>
		);
};

export default TrangChuPage;
