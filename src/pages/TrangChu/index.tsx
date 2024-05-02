import useCheckAccess from '@/hooks/useCheckAccess';
import { unitName } from '@/services/base/constant';
import { Card, Col, Row, Segmented } from 'antd';
import ChartLuong from './components/CardLuong';
import CardThongKeChi from './components/CardThongKeChi';
import CharThongKeKHHĐ from './components/CharThongKeKHHĐ';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';
import { useState } from 'react';

const TrangChuPage = () => {
	const accessTrangChu = useCheckAccess('tai-chinh|trang-chu');
	const [activeTabs, setActiveTabs] = useState<string>('thu');
	if (accessTrangChu)
		return (
			<>
				<Segmented
					style={{ marginBottom: 12 }}
					onChange={(val) => {
						setActiveTabs(val as string);
					}}
					value={activeTabs}
					options={[
						{ value: 'thu', label: 'Thu' },
						{ value: 'chi', label: 'Chi' },
					]}
				/>
				{activeTabs === 'thu' && (
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<ChartLoaiKhoanThu />
						</Col>
						<Col span={24}>
							<ChartHinhThuc />
						</Col>
					</Row>
				)}
				{activeTabs === 'chi' && (
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<CardThongKeChi />
						</Col>
						<Col span={24}>
							<ChartLuong />
						</Col>
					</Row>
				)}

				<CharThongKeKHHĐ />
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
